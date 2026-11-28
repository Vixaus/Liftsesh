'use client'

// React
import { useEffect, useState } from "react"
// Date fns
import { format, parseISO, subWeeks, subMonths } from 'date-fns';
// Mui
import { Box, CircularProgress } from "@mui/material"
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
// Framer Motion
import { AnimatePresence } from "framer-motion"
// Components
import MuiSelect from '@/src/components/MuiSelect'
import PopupShell from './PopupShell'
import { chartSx, chartColors } from '@/src/lib/muiTheme'
// Hooks
import { useFetchChartData } from '@/src/app/hooks/useFetchData'

interface check {
   vis: boolean
   exercise_id: any
   exerciseName: string
   onClose: () => void
}

interface checkChartData {
   created_at: any
   weight?: number
   rep?: number
   volume?: number
}

const ChartPopup = ({ vis, exercise_id, exerciseName, onClose } :check) => {

   const [visible, setVisible] = useState<boolean>(vis)
   const [chartType, setChartType] = useState<string>('repNweight')
   const [chartData, setChartData] = useState<checkChartData[]>([])
   const [timestamp, setTimestamp] = useState<number>(0)


   const { data: FetchedChartData, isLoading } = useFetchChartData<checkChartData[]>({ exercise_id })

   const menuProps = [
      {value: '-1', label: 'A Week'}, 
      {value: '1', label: '1 Month'},
      {value: '3', label: '3 Months'},
      {value: '6', label: '6 Months'},
      {value: '12', label: '1 Year'},
      {value: '0', label: 'All'},
   ]




   const handleChangeTime = ( e: any) => {
      e.preventDefault()
      setTimestamp(Number(e.target.value))
   }  

   const handleChangeChart = ( e: React.MouseEvent<HTMLElement>, chart: string,) => {
      e.preventDefault()
      if (!chart) return
      setChartType(chart)
   }  

   useEffect(() => {

      const handleFilterChart = (e:any) => {
         if(isLoading) return
         if(e === 0){
            return(FetchedChartData)
         }else if(e === -1){
            const week = new Date(subWeeks(new Date(), 1))
            const filtered = FetchedChartData.filter((e) => new Date(e.created_at) >= week) || []

            return(filtered)
         }else{
            const month = new Date(subMonths(new Date(), Number(e)))
            const filtered = FetchedChartData.filter((e) => new Date(e.created_at) >= month) || []
            return(filtered)
         }
      }

      const fetchData = async () => {

         if(isLoading) return

         const filteredData = handleFilterChart(timestamp)
         if(!filteredData) return
         
         if(chartType === 'repNweight'){
             const parsedData = filteredData?.map((d) => ({
                created_at: parseISO(d.created_at),
                weight: Number(d.weight) || 0,
                rep: Number(d.rep) || 0
             })).filter(d => !isNaN(d.weight) && !isNaN(d.rep))

            parsedData?.sort((a, b) => a.created_at.getTime() - b.created_at.getTime())

            setChartData(parsedData)
         }
         else if (chartType === 'volume') {
            const volumeByDay = new Map<string, number>();

            filteredData?.forEach((d) => {
               const dayKey = format(parseISO(d.created_at), 'yyyy-MM-dd')
               const vol = Number(d.weight) * Number(d.rep);
               volumeByDay.set(dayKey, (volumeByDay.get(dayKey) || 0) + vol)
            });

            const calculated = Array.from(volumeByDay.entries()).map(([day, vol]) => ({
               created_at: parseISO(day),
               volume: vol || 0,
            }))

            calculated.sort((a, b) => a.created_at.getTime() - b.created_at.getTime())

            setChartData(calculated);
         }


      }

      fetchData()
   }, [exercise_id, chartType, FetchedChartData, isLoading, timestamp])


   const xAxis = [{
      scaleType: 'time' as const,
      dataKey: 'created_at',
      tickNumber: 5,
      valueFormatter: (v: Date) => format(v, 'd MMM'),
   }]

   return (
     <AnimatePresence onExitComplete={onClose}>
         {visible && (
            <PopupShell key='chart' onDismiss={() => setVisible(false)} title={exerciseName} className='max-w-[760px]'>
               <Box className='flex flex-col gap-4 px-5 pb-5 md:px-6 md:pb-6'>
                  <Box className='flex flex-wrap items-center justify-between gap-3'>
                     <ToggleButtonGroup
                        value={chartType}
                        exclusive
                        size='small'
                        onChange={handleChangeChart}
                        aria-label="Chart type"
                        sx={{
                           p: '3px',
                           gap: '3px',
                           bgcolor: 'rgba(255, 255, 255, 0.04)',
                           border: '1px solid rgba(255, 255, 255, 0.08)',
                           borderRadius: '11px',
                           '& .MuiToggleButton-root': {
                              border: 0,
                              borderRadius: '8px !important',
                              px: 1.75,
                              py: 0.75,
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: '#a0adc0',
                              textTransform: 'none',
                              '&.Mui-selected, &.Mui-selected:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)', color: '#ecf0f6' },
                           },
                        }}
                     >
                        <ToggleButton value="repNweight">Rep & Weight</ToggleButton>
                        <ToggleButton value="volume">Volume</ToggleButton>
                     </ToggleButtonGroup>
                     <MuiSelect onChange={handleChangeTime} defaultValue='0' menuProps={menuProps} />
                  </Box>

                  <Box className='h-[300px] md:h-[380px] w-full flex justify-center rounded-xl bg-ls-bg/60 border border-white/[0.06] py-2'>
                     {isLoading ? (
                        <CircularProgress className='mx-auto my-auto'/>
                     ) : chartData.length === 0 ? (
                        <span className='my-auto text-sm text-ls-muted'>No sets logged in this period</span>
                     ) : chartType === 'repNweight' ? (
                        <LineChart
                           dataset={chartData as any}
                           xAxis={xAxis}
                           yAxis={[
                              { id: 'weight', min: 0 },
                              { id: 'reps', min: 0, position: 'right' },
                           ]}
                           series={[
                              {
                                 id: 'series-weight',
                                 dataKey: 'weight',
                                 yAxisId: 'weight',
                                 label: 'Weight (kg)',
                                 color: chartColors.primary,
                                 valueFormatter: (v) => `${v} kg`,
                                 showMark: false,
                              },
                              {
                                 id: 'series-reps',
                                 dataKey: 'rep',
                                 yAxisId: 'reps',
                                 label: 'Reps',
                                 color: chartColors.secondary,
                                 valueFormatter: (v) => `${v} reps`,
                                 showMark: false,
                              },
                           ]}
                           margin={{ left: 0, right: 0, top: 16, bottom: 0 }}
                           sx={chartSx}
                        />
                     ) : (
                        <LineChart
                           dataset={chartData as any}
                           xAxis={xAxis}
                           series={[
                              {
                                 dataKey: 'volume',
                                 label: 'Volume',
                                 color: chartColors.primary,
                                 showMark: false,
                              },
                           ]}
                           margin={{ left: 8, right: 16, top: 16, bottom: 0 }}
                           sx={chartSx}
                        />
                     )}
                  </Box>
               </Box>
            </PopupShell>
         )}
      </AnimatePresence>
  )
}

export default ChartPopup
