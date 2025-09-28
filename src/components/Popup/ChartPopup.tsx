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

   const [visible, setVisible] = useState<boolean>(vis)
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
         const { data, error } = await supabase
            .from('exercise_log')
            .select('*')
            .eq('exercise_id', exercise_id)
            .gte('created_at', month.toISOString())
            .order('created_at', { ascending: true });

         if (error) {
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
               <Box onClick={() => setVisible(false)} className="fixed inset-0 z-50 w-screen h-screen flex place-items-center justify-center bg-black/5 backdrop-blur-sm">
                  <motion.div
                     layout
                     onClick={(e) => {e.stopPropagation()}}
                     className='2xl:w-[750px] md:w-[700px] md:p-8 md:h-[620px] w-[350px] h-[520px] py-6 px-4 rounded-2xl bg-gray-800 flex flex-col text-white shadow-modern' 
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
                        <ToggleButtonGroup
                           color="primary"
                           value={timestamp}
                           exclusive
                           onChange={handleChangeTime}
                           aria-label="timestamp"
                           sx={{
                              '& .MuiToggleButton-root': {
                                 color: 'white',
                                 borderColor: 'rgba(255, 255, 255, 0.2)',
                                 backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                 borderRadius: '12px',
                                 margin: '0 4px',
                                 padding: '8px 16px',
                                 fontWeight: '600',
                                 transition: 'all 0.3s ease',
                                 '&:hover': {
                                    backgroundColor: 'rgba(66, 165, 245, 0.2)',
                                    borderColor: 'rgba(66, 165, 245, 0.5)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 4px 12px rgba(66, 165, 245, 0.3)'
                                 },
                                 '&.Mui-selected': {
                                    backgroundColor: 'linear-gradient(135deg, #42a5f5 0%, #1976d2 100%)',
                                    borderColor: '#42a5f5',
                                    color: 'white',
                                    boxShadow: '0 4px 12px rgba(66, 165, 245, 0.4)',
                                    '&:hover': {
                                       backgroundColor: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)'
                                    }
                                 }
                              }
                           }}
                        >
                           <ToggleButton value={1}>1M</ToggleButton>
                           <ToggleButton value={3}>3M</ToggleButton>
                           <ToggleButton value={6}>6M</ToggleButton>
                           <ToggleButton value={12}>1Y</ToggleButton>
                        </ToggleButtonGroup>

                        <Box className='md:h-[380px] md:py-4 w-full flex justify-center rounded-2xl h-[280px] py-2 glass-dark shadow-modern'>
                           {chartType === 'repNweight' && !loading ? (
                              <LineChart
                                 dataset={chartData}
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
                                       label: 'Weight (kg)',
                                       labelStyle: { fontSize: 14, fill: 'white', fontWeight: '700' },
                                       tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
                                    },       
                                    { 
                                       id: 'reps',   
                                       min: 0, 
                                       label: 'Reps', 
                                       position: 'right',
                                       labelStyle: { fontSize: 14, fill: 'white', fontWeight: '700' },
                                       tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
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
                                    left: 20,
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
                                    '& .MuiChartsLine-root':      { strokeWidth: 3 },
                                    '& .MuiChartsMark-root':      { 
                                       fill: 'white !important',
                                       stroke: 'white !important',
                                       strokeWidth: 2,
                                       r: 6
                                    }
                                 }}
                              />

                           ) : chartType === 'volume' && !loading ? (
                              
                              <LineChart
                                 dataset={chartData}
                                 xAxis={[{
                                    scaleType: 'time',
                                    dataKey: 'created_at',
                                    tickNumber: 6,
                                    valueFormatter: (v) => format(v as Date, 'd MMM yy'),
                                    tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
                                 }]}

                                 yAxis={[
                                    { 
                                       min: 0, 
                                       label: 'Volume',
                                       labelStyle: { fontSize: 14, fill: 'white', fontWeight: '700' },
                                       tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
                                    },       
                                 ]}

                                 series={[
                                    {
                                       dataKey: 'volume',
                                       label: 'Volume',
                                       color: '#42a5f5',
                                       showMark: false,
                                    },
                                 ]}

                                 margin={{
                                    left: 20,
                                    right: 40,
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