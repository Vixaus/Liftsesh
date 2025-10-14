'use client'
// React
import { useState, useEffect } from 'react';
// Mui
import { Box, CircularProgress } from '@mui/material'
import { LineChart } from '@mui/x-charts/LineChart';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Date
import { format, subMonths, subWeeks } from 'date-fns'
// Components
import NavBar from '@/src/components/Navbar/NavBar'
import MuiSelect from '@/src/components/MuiSelect'
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import AddNew from '@/src/components/Popup/AddNew';
import { AddNewButton } from '@/src/components/AddNewButton';
import AlertPopup from '@/src/components/Popup/AlertPopup';
// Action
import { upsert } from '@/src/app/action/supabaseAction';
// Hook
import { useFetchUserProfile, useFetchUserSetting } from '@/src/app/hooks/useFetchData';
// React Query
import { useQueryClient } from '@tanstack/react-query';

interface userData {
   current_weight: {
      date: string
      weight: number
   }[]
   goal_weight: number
}

interface filteredWeight {
   date: string
   weight: number
}

interface userSetting {
   unit_measure: string
}

type alert = 'success' | 'info' | 'warning' | 'error'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

const ClientWeight = ( { user_id }: any) => {

   const [visAddNew, setVisAddNew] = useState(false);
   const [visEdit, setVisEdit] = useState(false);
   const [currentWeight, setCurrentWeight] = useState<number>(0);
   const [editDate, setEditDate] = useState<string>('');
   const [filteredWeight, setFilteredWeight] = useState<filteredWeight[]>([]);
   const [goalWeight, setGoalWeight] = useState<number>(0)
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])

   const queryClient = useQueryClient()

   const { data: userData } = useFetchUserProfile<userData>({currentUserId: user_id})
   const { data: userSetting } = useFetchUserSetting<userSetting>()

   useEffect(() => {
      if(userData?.current_weight) {
         setFilteredWeight(userData.current_weight)
      }
      console.log(userData)
   }, [userData?.current_weight, userData])

   const handleFilterWeight = (e:any) => {
      if(e.target.value === '0'){
         setFilteredWeight(userData?.current_weight)
         return
      } else if(e.target.value === '-1'){
         const week = new Date(subWeeks(new Date(), 1))
         const filtered = userData?.current_weight.filter((e) => new Date(e.date) >= week) || []
         setFilteredWeight(filtered)
         return
      }else{
         const month = new Date(subMonths(new Date(), Number(e.target.value)))
         const filtered = userData?.current_weight.filter((e) => new Date(e.date) >= month) || []
         setFilteredWeight(filtered)
      }
   }

   const handleChangeTS = (e:any) => {
      if(userData?.current_weight.length === 0) return
      handleFilterWeight(e)
      console.log(filteredWeight)
   }

   const menuProps = [
      {value: '-1', label: 'A Week'}, 
      {value: '1', label: '1 Month'},
      {value: '3', label: '3 Months'},
      {value: '6', label: '6 Months'},
      {value: '12', label: '1 Year'},
      {value: '0', label: 'All'},
   ]


   const handleAddNewWeight = async (weight: number) => {
      const error = await upsert("user_profile", {user_id, current_weight: [{date: new Date().toISOString(), weight: weight}, ...(userData?.current_weight || [])]}, "user_id")
      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to add new weight', alertType: 'error'}])
         setStartInterval(true)
         return
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully added new weight', alertType: 'success'}])
         setStartInterval(true)
         queryClient.invalidateQueries({ queryKey: ['user_profile'] })
      }
   }

   const handleRemoveWeight = async (date: string) => {
      const error = await upsert("user_profile", {user_id, current_weight: (userData?.current_weight || []).filter((e) => e.date !== date)}, "user_id")
      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to remove weight', alertType: 'error'}])
         setStartInterval(true)
         return
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully removed weight', alertType: 'success'}])
         setStartInterval(true)
         queryClient.invalidateQueries({ queryKey: ['user_profile'] })
      }
   }

   const handleEditWeight = async (weight: number) => {
      if(weight === currentWeight) return
      
      const error = await upsert("user_profile", {user_id, current_weight: (userData?.current_weight || []).map((e) => e.date === editDate ? {date: e.date, weight: weight} : e)}, "user_id")
      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to edit weight', alertType: 'error'}])
         setStartInterval(true)
         return
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully edited weight', alertType: 'success'}])
         setStartInterval(true)
         setCurrentWeight(weight)
         setEditDate('')
         queryClient.invalidateQueries({ queryKey: ['user_profile'] })
      }
   }

   useEffect(() => {
      if(!userData?.goal_weight) return
      const highestWeight = userData?.current_weight.reduce((max, weight) => Math.max(max, weight.weight), 0)
      const calculated = Math.round((highestWeight / userData?.goal_weight) * 100)
      setGoalWeight(calculated)
   },[userData?.goal_weight, userData?.current_weight])

  return (
   <>
     <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
      <NavBar/>
      <AnimatePresence>
         <motion.div
            className='md:ml-[75px] h-[calc(100vh-110px)] px-3 py-2 text-white
                        md:px-5 md:h-[calc(100vh-70px)] select-none'
            key='page'
            initial={{ x: 0, opacity: 0 , transition: { duration: 0 }}}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
         >
             <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Weight</h1>
            <Box className='w-full h-full bg-[#0E1E37] rounded-2xl p-4 flex flex-col gap-3'>
               <Box className='flex gap-5 w-full place-items-center'>
                  <MuiSelect onChange={handleChangeTS} defaultValue='0' menuProps={menuProps} />
                  <p className='md:text-base text-white/80 text-sm'>{goalWeight >= 100 ? 'Goal Reached' : `${goalWeight}% From Your Goal`}</p>
               </Box>
               <Box className='md:h-[350px] h-[250px] w-full flex justify-center rounded-2xl glass-dark shadow-modern flex-shrink-0'>
                   {!userData ? (
                        <CircularProgress className='mx-auto my-auto'/>
                     ) : filteredWeight && filteredWeight.length > 0 ? (
                     <LineChart
                        dataset={filteredWeight.map(item => ({
                           ...item,
                           date: new Date(item.date)
                        }))}
                        xAxis={[{
                           scaleType: 'time',
                           dataKey: 'date',
                           tickNumber: 6,
                           valueFormatter: (v) => format(v as Date, 'd MMM yy'),
                           tickLabelStyle: { fontSize: 12, fill: 'rgba(255, 255, 255, 0.8)' }
                        }]}

                        series={[
                           {
                              dataKey: 'weight',
                              label: `Weight (${userSetting?.unit_measure})`,
                              color: '#42a5f5',
                              showMark: false,
                           },
                        ]}

                        margin={{
                           left: 0,
                           right: 40,
                           top: 20,
                           bottom: 10,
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
                  ):(
                    <span className='text-white/60 text-center my-auto'>No data available</span>
                  )}
               </Box>
               <h2 className='md:text-2xl text-xl text-white ml-2 font-bold'>Weight Record</h2>
               <Box className='md:p-6 md:gap-4 w-full flex-1 glass-dark rounded-2xl p-4 flex flex-col overflow-auto gap-2 custom-scrollbar' >
                  {/* Header */}
                  <Box className='w-full grid grid-cols-3 gap-4 border-b border-white/10 pb-2'>
                     <h3 className='md:text-xl text-lg text-white font-bold'>Date</h3>
                     <h3 className='md:text-xl text-lg text-white font-bold'>Weight</h3>
                  </Box>
                  <AnimatePresence>
                     {!userData ? (
                        <CircularProgress className='mx-auto my-auto'/>
                     ) : filteredWeight && filteredWeight.length > 0 ? (
                        filteredWeight?.map((data) => (
                           <motion.div
                              layout
                              key={data.date}
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.25 }}
                              className='w-full grid grid-cols-3 gap-4 border border-white/10 rounded-lg p-3 
                                       hover:bg-white/10 transition-all duration-200 hover-scale-101 hover:border-white/30'>
                                 <h4 className='md:text-lg text-base text-white font-medium'>{format(data.date, 'dd/MM/yy')}</h4>
                                 <h4 className='md:text-lg text-base text-white font-medium'>{data.weight} {userSetting?.unit_measure}</h4>
                                 <Box className='flex justify-end gap-2 mr-2'>
                                    <button onClick={() => {setVisEdit(true); setEditDate(data.date); setCurrentWeight(data.weight)}} 
                                       className={`bg-gradient-to-r from-green-500 to-green-600 icon-bg hover-scale-110 shadow-modern transition-all duration-200`}>

                                       <EditIcon 
                                          sx={{
                                             color:'white', 
                                             opacity: 0.8,
                                             fontSize: {
                                                xs: 22,
                                                md: 26
                                             }
                                          }}/>
                                    </button>
                                    <button onClick={() => handleRemoveWeight(data.date)}
                                       className={`bg-gradient-to-r from-red-500 to-red-600 icon-bg hover-scale-110 shadow-modern transition-all duration-200`}>
                                       <CloseIcon 
                                          sx={{
                                             color:'white', 
                                             opacity: 0.8,
                                             fontSize: {
                                                xs: 22,
                                                md: 26
                                             }
                                          }}
                                       />
                                    </button>
                                 </Box>
                           </motion.div>
                        ))
                     ) : (
                        <span className='text-white/60 text-center my-auto'>No data available</span>
                     )}
                  </AnimatePresence>
               </Box>
               <Box className='md:[w-50%] w-[60%] mx-auto' >
                  <AddNewButton handleClick={() => setVisAddNew(true)} buttonTitle='Add New Weight'/>
               </Box>
            </Box>
      </motion.div>
      </AnimatePresence>
      {
         visAddNew && <AddNew vis={visAddNew} onClose={() => setVisAddNew(false)} title='Add New Weight' buttonTitle='Add New Weight' placeholder={`Enter Weight (${userSetting?.unit_measure})`}
         handleAddNew={(weight) => handleAddNewWeight(Number(weight))}/>
      }
      {
         visEdit && <AddNew vis={visEdit} onClose={() => setVisEdit(false)} title='Edit Weight' buttonTitle='Edit Weight' placeholder={`Enter Weight (${userSetting?.unit_measure})`}
         handleAddNew={(weight) => handleEditWeight(Number(weight))}/>
      }
   </>
  )
}

export default ClientWeight