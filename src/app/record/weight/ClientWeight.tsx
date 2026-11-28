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
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { chartSx, chartColors } from '@/src/lib/muiTheme';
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

const ClientWeight = ( { user_id, email }: any) => {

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
      const error = await upsert("user_profile", {email, user_id, current_weight: [{date: new Date().toISOString(), weight}, ...(userData?.current_weight || [])]}, "user_id")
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
      const error = await upsert("user_profile", {email, user_id, current_weight: (userData?.current_weight || []).filter((e) => e.date !== date)}, "user_id")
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
      if(userData?.goal_weight && userData?.current_weight) {
         const highestWeight = userData?.current_weight.reduce((max, weight) => Math.max(max, weight.weight), 0)
         const calculated = Math.round((highestWeight / userData?.goal_weight) * 100)
         setGoalWeight(calculated)
      }
   },[userData?.goal_weight, userData?.current_weight])

  return (
   <>
     <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
      <NavBar/>
      <motion.main
         className='ls-page select-none'
         key='page'
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ duration: 0.25 }}
      >
         <Box className='w-full max-w-5xl mx-auto flex flex-col gap-4 md:gap-5'>
            <Box className='flex items-end justify-between gap-4 mb-2'>
               <Box>
                  <h1 className='ls-page-title'>Weight</h1>
                  <p className='ls-page-subtitle'>{goalWeight >= 100 ? 'Goal Reached' : `${goalWeight}% From Your Goal`}</p>
               </Box>
               <Box className='shrink-0 max-sm:hidden'>
                  <AddNewButton handleClick={() => setVisAddNew(true)} buttonTitle='Add New Weight'/>
               </Box>
            </Box>

            {/* Chart */}
            <Box component='section' className='ls-card p-4 md:p-5 flex flex-col gap-3'>
               <Box className='flex items-center justify-between gap-3'>
                  <h2 className='ls-section-title'>Progress</h2>
                  <MuiSelect onChange={handleChangeTS} defaultValue='0' menuProps={menuProps} />
               </Box>
               <Box className='h-[240px] md:h-[340px] w-full flex justify-center'>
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
                           tickNumber: 5,
                           valueFormatter: (v) => format(v as Date, 'd MMM'),
                        }]}
                        series={[
                           {
                              dataKey: 'weight',
                              label: `Weight (${userSetting?.unit_measure})`,
                              color: chartColors.primary,
                              showMark: false,
                              area: true,
                           },
                        ]}
                        margin={{ left: 0, right: 16, top: 16, bottom: 0 }}
                        sx={{ ...chartSx, '& .MuiAreaElement-root': { fill: 'url(#weightFill)' } }}
                     >
                        <defs>
                           <linearGradient id='weightFill' x1='0' y1='0' x2='0' y2='1'>
                              <stop offset='0%' stopColor={chartColors.primary} stopOpacity={0.22} />
                              <stop offset='100%' stopColor={chartColors.primary} stopOpacity={0} />
                           </linearGradient>
                        </defs>
                     </LineChart>
                  ):(
                    <Box className='my-auto flex flex-col items-center text-center px-6'>
                      <p className='text-ls-ink font-medium'>No weight logged yet</p>
                      <p className='mt-1 text-sm text-ls-muted'>Add your first entry to see your trend.</p>
                    </Box>
                  )}
               </Box>
            </Box>

            {/* Records */}
            <Box component='section' className='ls-card flex flex-col'>
               <h2 className='ls-section-title px-4 pt-4 md:px-5 md:pt-5 pb-3'>Weight Record</h2>
               <Box className='grid grid-cols-[1fr_1fr_auto] gap-4 px-4 md:px-5 pb-2 text-[13px] font-medium text-ls-subtle border-b border-white/[0.06]'>
                  <span>Date</span>
                  <span>Weight</span>
                  <span className='w-[76px]' aria-hidden='true'></span>
               </Box>
               <Box className='max-h-[420px] overflow-y-auto custom-scrollbar'>
                  {!userData ? (
                     <Box className='flex justify-center py-10'><CircularProgress/></Box>
                  ) : filteredWeight && filteredWeight.length > 0 ? (
                     <AnimatePresence initial={false}>
                        {filteredWeight?.map((data) => (
                           <motion.div
                              layout
                              key={data.date}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className='grid grid-cols-[1fr_1fr_auto] items-center gap-4 px-4 md:px-5 py-2 border-b border-white/[0.04] last:border-b-0 transition-colors hover:bg-white/[0.03]'>
                                 <span className='text-[15px] tabular-nums text-ls-muted'>{format(data.date, 'dd/MM/yy')}</span>
                                 <span className='text-[15px] font-medium tabular-nums text-ls-ink'>{data.weight} <span className='font-normal text-ls-subtle'>{userSetting?.unit_measure}</span></span>
                                 <Box className='flex justify-end gap-1 w-[76px]'>
                                    <button type='button' aria-label='Edit entry' onClick={() => {setVisEdit(true); setEditDate(data.date); setCurrentWeight(data.weight)}} className='ls-icon-btn'>
                                       <EditIcon sx={{ fontSize: 18 }}/>
                                    </button>
                                    <button type='button' aria-label='Delete entry' onClick={() => handleRemoveWeight(data.date)} className='ls-icon-btn-danger'>
                                       <DeleteOutlineIcon sx={{ fontSize: 20 }}/>
                                    </button>
                                 </Box>
                           </motion.div>
                        ))}
                     </AnimatePresence>
                  ) : (
                     <p className='py-10 text-center text-sm text-ls-muted'>No data available</p>
                  )}
               </Box>
            </Box>

            <Box className='sm:hidden sticky bottom-4'>
               <AddNewButton handleClick={() => setVisAddNew(true)} buttonTitle='Add New Weight'/>
            </Box>
         </Box>
      </motion.main>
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
