'use client'

// React
import { useEffect, useState } from "react"
// Date fns
import { format, parseISO, subWeeks, subMonths } from 'date-fns';
// Mui
import { Box, CircularProgress } from "@mui/material"
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
// Framer Motion
import { AnimatePresence, motion } from "framer-motion"
// Components
import MuiSelect from '@/src/components/MuiSelect'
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


   return (
     <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={() => setVisible(false)} className="fixed inset-0 z-50 w-screen h-screen flex place-items-center justify-center bg-black/5 backdrop-blur-sm">
                  <motion.div
                     layout
                     onClick={(e) => {e.stopPropagation()}}
                     className='2xl:w-[750px] md:w-[700px] md:p-8 md:h-[620px] w-[350px] h-[520px] py-6 px-4 rounded-2xl bg-[#0E1E37] flex flex-col text-white shadow-modern' 
                     key='chart'
                     initial={{ y: 100, opacity: 0, scale: 0.95 }}
                     animate={{ y: 0, opacity: 1, scale: 1 }}
                     exit={{ y: 100, opacity: 0, scale: 0.95 }}
                     transition={{ duration: 0.1, ease: "easeOut" }}
                  >
                     <Box className='flex mb-4 place-items-center'>
                        <button onClick={() => setVisible(false)} className='p-2 rounded-full hover:bg-white/10 transition-all duration-200 hover-scale-105'>
                           <ArrowBackIosIcon sx={{fontSize:28, color: 'white'}}/>
                        </button>
                        <h2 className='md:text-[2rem] text-2xl font-bold text-white'>{exerciseName}</h2>
                     </Box>

                     <Box className='flex flex-col place-items-center gap-5'>
                        <Box className='flex w-full justify-start'>
                           <MuiSelect onChange={handleChangeTime} defaultValue='0' menuProps={menuProps} />
                        </Box>

                        <Box className='md:h-[380px] md:py-4 w-full flex justify-center rounded-2xl h-[280px] py-2 glass-dark shadow-modern'>
                           {chartType === 'repNweight' && !isLoading ? (
                              <LineChart
                                 dataset={chartData as any}
                                 xAxis={[{
                                    scaleType: 'time',
                                    dataKey: 'created_at',
                                    tickNumber: 6,
                                    valueFormatter: (v) => format(v as Date, 'd MMM yy'),
                                    tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
                                 }]}

                                 yAxis={[
                                    { 
                                       id: 'weight', 
                                       min: 0, 
                                    },       
                                    { 
                                       id: 'reps',   
                                       min: 0, 
                                       position: 'right',
                                    }
                                 ]}

                                 series={[
                                    {
                                       id: 'series-weight',
                                       dataKey: 'weight',
                                       yAxisId: 'weight',
                                       label: 'Weight (kg)',
                                       color: '#42a5f5',
                                       valueFormatter: (v) => `${v} kg`,
                                       showMark: false,
                                    },
                                    {
                                       id: 'series-reps',
                                       dataKey: 'rep',
                                       yAxisId: 'reps',
                                       label: 'Reps',
                                       color: '#66bb6a',
                                       valueFormatter: (v) => `${v} reps`,
                                       showMark: false,
                                    },
                                 ]}

                                 margin={{
                                    left: 0,
                                    right: 0,
                                    top: 20,
                                    bottom: 0,
                                 }}

                                 sx={{
                                    width: '100%',
                                    height: '100%',
                                    '& .MuiChartsAxis-line':      { stroke: 'rgba(255, 255, 255, 0.4) !important', strokeWidth: 2 },
                                    '& .MuiChartsAxis-tick':      { stroke: 'rgba(255, 255, 255, 0.4) !important', strokeWidth: 1.5 },
                                    '& .MuiChartsAxis-tickLabel': { fill: 'rgba(255, 255, 255, 0.9) !important', fontSize: '13px', fontWeight: '500' },
                                    '& .MuiChartsAxis-label':     { fill: 'white !important', fontSize: '16px', fontWeight: '700' },
                                    '& .MuiChartsGrid-line':      { stroke: 'rgba(255, 255, 255, 0.15) !important', strokeWidth: 1 },
                                    '& .MuiChartsLegend-root':    { color: 'white !important', fontSize: '14px', fontWeight: '600' },
                                    '& .MuiChartsTooltip-root':   { 
                                       backgroundColor: 'rgba(0, 0, 0, 0.9) !important', 
                                       border: '1px solid rgba(255, 255, 255, 0.3) !important', 
                                       borderRadius: '12px !important',
                                       backdropFilter: 'blur(10px) !important',
                                       boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5) !important'
                                    },
                                    '& .MuiChartsLine-root':      { strokeWidth: 3 },
                                    '& .MuiChartsMark-root':      { 
                                       fill: 'white !important',
                                       stroke: 'white !important',
                                       strokeWidth: 2,
                                       r: 6
                                    }
                                 }}
                              />

                           ) : chartType === 'volume' && !isLoading ? (
                              
                              <LineChart
                                 dataset={chartData as any}
                                 xAxis={[{
                                    scaleType: 'time',
                                    dataKey: 'created_at',
                                    tickNumber: 6,
                                    valueFormatter: (v) => format(v as Date, 'd MMM yy'),
                                    tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
                                 }]}

                                 series={[
                                    {
                                       dataKey: 'volume',
                                       label: 'Volume',
                                       color: '#42a5f5',
                                       showMark: false,
                                    },
                                 ]}

                                 margin={{
                                    left: 10,
                                    right: 20,
                                    top: 20,
                                    bottom: 0,
                                 }}

                                 sx={{
                                    width: '100%',
                                    height: '100%',
                                    '& .MuiChartsAxis-line':      { stroke: 'rgba(255, 255, 255, 0.4) !important', strokeWidth: 2 },
                                    '& .MuiChartsAxis-tick':      { stroke: 'rgba(255, 255, 255, 0.4) !important', strokeWidth: 1.5 },
                                    '& .MuiChartsAxis-tickLabel': { fill: 'rgba(255, 255, 255, 0.9) !important', fontSize: '13px', fontWeight: '500' },
                                    '& .MuiChartsAxis-label':     { fill: 'white !important', fontSize: '16px', fontWeight: '700' },
                                    '& .MuiChartsGrid-line':      { stroke: 'rgba(255, 255, 255, 0.15) !important', strokeWidth: 1 },
                                    '& .MuiChartsLegend-root':    { color: 'white !important', fontSize: '14px', fontWeight: '600' },
                                    '& .MuiChartsTooltip-root':   { 
                                       backgroundColor: 'rgba(0, 0, 0, 0.9) !important', 
                                       border: '1px solid rgba(255, 255, 255, 0.3) !important', 
                                       borderRadius: '12px !important',
                                       backdropFilter: 'blur(10px) !important',
                                       boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5) !important'
                                    },
                                    '& .MuiChartsLine-root':      { 
                                       strokeWidth: 3,
                                       '&:hover': { stroke: 'white !important', strokeWidth: 4 }
                                    },
                                    '& .MuiChartsMark-root':      { 
                                       fill: 'white !important',
                                       stroke: 'white !important',
                                       strokeWidth: 2,
                                       r: 6
                                    }
                                 }}
                              />

                           ) : (
                              <CircularProgress className='mx-auto my-auto'/>
                           )
                        }  
                           
                     </Box>

                        <ToggleButtonGroup
                           color="primary"
                           value={chartType}
                           exclusive
                           onChange={handleChangeChart}
                           aria-label="chartType"
                           sx={{
                              '& .MuiToggleButton-root': {
                                 color: 'white',
                                 borderColor: 'rgba(255, 255, 255, 0.2)',
                                 backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                 borderRadius: '12px',
                                 margin: { xs: '0 4px', md: '0 8px' },
                                 padding: { xs: '8px 16px', md: '10px 20px' },
                                 fontWeight: '600',
                                 minWidth: { xs: '120px', md: '150px' },
                                 transition: 'all 0.3s ease',
                                 '&:hover': {
                                    backgroundColor: 'rgba(66, 165, 245, 0.2)',
                                    borderColor: 'rgba(66, 165, 245, 0.5)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 4px 12px rgba(66, 165, 245, 0.3)'
                                 },
                                 '&.Mui-selected': {
                                    background: 'linear-gradient(135deg, #42a5f5 0%, #1976d2 100%)',
                                    borderColor: '#42a5f5',
                                    color: 'white',
                                    boxShadow: '0 4px 12px rgba(66, 165, 245, 0.4)',
                                    '&:hover': {
                                       background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)'
                                    }
                                 }
                              }
                           }}
                        >
                           <ToggleButton value="repNweight">Rep & Weight</ToggleButton>
                           <ToggleButton value="volume">Volume</ToggleButton>
                        </ToggleButtonGroup>

                     </Box>

                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
  )
}

export default ChartPopup