'use client'

// React
import { useEffect, useState } from "react"
// Supabase
import { supabase } from "@/src/supabase/client";
// Date fns
import { format, parseISO } from 'date-fns';
// Mui
import { Box, CircularProgress } from "@mui/material"
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
// Framer Motion
import { AnimatePresence, motion } from "framer-motion"

interface check {
   vis: boolean
   exercise_id: any
   exerciseName: string
   onClose: () => void
}

const ChartPopup = ({ vis, exercise_id, exerciseName, onClose } :check) => {

   const [visible, setVisble] = useState<boolean>(vis)
   const [loading, setLoading] = useState<boolean>(true)
   const [timestamp, setTimestamp] = useState<number>(12)
   const [chartType, setChartType] = useState<string>('repNweight')
   const [chartData, setChartData] = useState<{ created_at: Date; weight?: number; rep?: number, volume?: number}[]>([])


   const handleChangeTime = ( e: React.MouseEvent<HTMLElement>, time: number,) => {
      e.preventDefault()
      if (!time) return
      setTimestamp(time)
   }  

    const handleChangeChart = ( e: React.MouseEvent<HTMLElement>, chart: string,) => {
      e.preventDefault()
      if (!chart) return
      setChartType(chart)
   }  

   useEffect(() => {
      const fetchData = async () => {

         setLoading(true)

         const month = new Date();
         month.setMonth(month.getMonth() - timestamp);
         console.log(month)
         const { data, error } = await supabase
            .from('exercise_log')
            .select('*')
            .eq('exercise_id', exercise_id)
            .gte('created_at', month.toISOString())
            .order('created_at', { ascending: true });

         if (error) {
            console.log('Failed to get data')
            return
         }

         if(chartType === 'repNweight'){
            const parsedData = data.map((d) => ({
               created_at: parseISO(d.created_at),
               weight: Number(d.weight),
               rep: Number(d.rep)
            }))

            parsedData.sort((a, b) => a.created_at.getTime() - b.created_at.getTime())

            setChartData(parsedData)
         }
         else if (chartType === 'volume') {
            const volumeByDay = new Map<string, number>();

            data.forEach((d) => {
               const dayKey = format(parseISO(d.created_at), 'yyyy-MM-dd')
               const vol = Number(d.weight) * Number(d.rep);
               volumeByDay.set(dayKey, (volumeByDay.get(dayKey) || 0) + vol)
            });

            const calculated = Array.from(volumeByDay.entries()).map(([day, vol]) => ({
               created_at: parseISO(day),
               volume: vol,
            }))

            calculated.sort((a, b) => a.created_at.getTime() - b.created_at.getTime())

            setChartData(calculated);
         }


         setLoading(false)
      }

      fetchData()
   }, [exercise_id, timestamp, chartType])


   return (
     <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={() => setVisble(false)} className={`fixed inset-0 z-50 min-h-screen grid place-items-center bg-black/30 backdrop-blur-sm`}>
                  <motion.div
                     layout
                     onClick={(e) => {e.stopPropagation()}}
                     className='md:size-[500px] w-[325px] h-[400px] p-3 rounded-xl bg-gray-800 flex flex-col text-white shadow-md shadow-gray-700' 
                     key='New'
                     initial={{ y: 40, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     exit={{ y: 40, opacity: 0 }}
                     transition={{ duration: 0.25 }}
                  >
                     <Box className='md:my-7 gap-3 text-xl m-5 ml-5 flex place-items-center'>
                        <button onClick={() => setVisble(false)}>
                           <ArrowBackIosIcon sx={{fontSize:28}}/>
                        </button>
                        <h2 className='md:text-[2rem] text-2xl font-bold '>{exerciseName}</h2>
                     </Box>

                     <Box className='flex flex-col place-items-center gap-5'>
                        <ToggleButtonGroup
                           color="primary"
                           value={timestamp}
                           exclusive
                           onChange={handleChangeTime}
                           aria-label="timestamp"
                        >
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value={1}> 
                              1M 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value={3}> 
                              3M 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value={6}> 
                              6M 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value={12}> 
                              1Y 
                           </ToggleButton>
                        </ToggleButtonGroup>

                        <Box className=' md:h-[270px] w-full flex justify-center rounded-xl h-[200px] bg-gray-500/20'>
                           {chartType === 'repNweight' && !loading ? (
                              <LineChart
                                 dataset={chartData}
                                 xAxis={[{
                                    scaleType: 'time',
                                    dataKey: 'created_at',
                                    tickNumber: 0,
                                    valueFormatter: (v) => format(v as Date, 'd MMM yy'),
                                    labelStyle: { fill: 'white' },
                                    tickLabelStyle: { fill: 'white' },
                                 }]}

                                 yAxis={[
                                    { id: 'weight', min: 0, label: 'Weight (kg)' },       
                                    { id: 'reps',   min: 0, label: 'Reps', position: 'right' }
                                 ]}

                                 series={[
                                    {
                                       id: 'series-weight',
                                       dataKey: 'weight',
                                       yAxisId: 'weight',
                                       label: 'Weight (kg)',
                                       color: '#7aa2ff',
                                       valueFormatter: (v) => `${v} kg`,
                                       showMark: true,
                                    },
                                    {
                                       id: 'series-reps',
                                       dataKey: 'rep',
                                       yAxisId: 'reps',
                                       label: 'Reps',
                                       color: '#ffb74d',
                                       valueFormatter: (v) => `${v} reps`,
                                       showMark: true,
                                    },
                                 ]}

                                 height={260}

                                 sx={{
                                    '& .MuiChartsAxis-line': { stroke: 'white' },
                                    '& .MuiChartsAxis-tick': { stroke: 'white' },
                                    '& .MuiChartsAxis-tickLabel': { fill:   'white' },
                                    '& .MuiChartsAxis-label': { fill:   'white' },
                                    '& .MuiChartsGrid-line': { stroke: 'white' },
                                    '& .MuiChartsLegend-root': { color:  'white' },
                                 }}
                              />

                           ) : chartType === 'volume' && !loading ? (
                              
                              <LineChart
                                 dataset={chartData}
                                 xAxis={[{
                                    scaleType: 'time',
                                    dataKey: 'created_at',
                                    tickNumber: 0,
                                    valueFormatter: (v) => format(v as Date, 'd MMM yy'),
                                    labelStyle: { fill: 'white' },
                                    tickLabelStyle: { fill: 'white' },
                                 }]}

                                 yAxis={[
                                    { min: 0, label: 'Volume' },       
                                 ]}

                                 series={[
                                    {
                                       dataKey: 'volume',
                                       label: 'Volume',
                                       color: '#7aa2ff',
                                       showMark: true,
                                    },
                                 ]}

                                 height={260}

                                 sx={{
                                    '& .MuiChartsAxis-line': { stroke: 'white' },
                                    '& .MuiChartsAxis-tick': { stroke: 'white' },
                                    '& .MuiChartsAxis-tickLabel': { fill: 'white' },
                                    '& .MuiChartsAxis-label': { fill:   'white' },
                                    '& .MuiChartsGrid-line': { stroke: 'white' },
                                    '& .MuiChartsLegend-root': { color:  'white' },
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
                        >
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 130, md: 200}, py: {xs: 0.2, md: 0.5} }} value="repNweight"> 
                              Rep & Weight 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 130, md: 200}, py: {xs: 0.2, md: 0.5} }} value="volume"> 
                              Volume
                           </ToggleButton>
                        </ToggleButtonGroup>

                     </Box>

                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
  )
}

export default ChartPopup