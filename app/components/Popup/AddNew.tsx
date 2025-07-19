'use client'
// React
import { useEffect, useState } from 'react'
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { Autocomplete, Box } from '@mui/material'
import { muiTextArea } from '../../lib/muiTextArea'
import TextField from '@mui/material/TextField';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Component
import { AddNewButton } from '../../components/AddNewButton';

interface check{
   onClose: () => void
   handleAddNew?: (name: string) => void
   handleNewRecord?: (rep: number, weight: number, note: string) => void
   vis: boolean
   title: string
   section?: string
   placeholder?: string
}

interface fetchAPI {
   name: string
   id: string
}

export default function AddNew({onClose, handleAddNew = () => {}, handleNewRecord = () => {}, vis, title, section, placeholder}:check){


   const [routineName, setRoutineName] = useState<string>("")
   const [resetPassEmail, setResetPassEmail] = useState<string>("")
   const [visible, setVisible] = useState<boolean>(vis)
   const [selectedExercise, setSelectedExercise] = useState<string>("")
   const [selectList, setSelectList] = useState<fetchAPI[]>([])
   const [visibleList, setVisibleList] = useState<fetchAPI[]>([])
   const [selectPage, setSelectPage] = useState<number>(10)
   const [searchQuery, setSearchQuery] = useState("")
   const [enterRep, setEnterRep] = useState<number>(0)
   const [enterWeight, setEnterWeight] = useState<number>(0)
   const [note, setNote] = useState<string>("")
   const [validatedEmail, setValidatedEmail] = useState<boolean>(true)

   const filteredList = selectList
      .filter((ex) => ex.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, selectPage)

   const handleSubmit = (e: any) => {
      e.preventDefault()
      if(routineName.trim()){
         handleAddNew(routineName)
         setVisible(false)
      }
      else if(selectedExercise.trim()){
         handleAddNew(selectedExercise)
         setVisible(false)
      }else if(enterRep && enterWeight){
         handleNewRecord(enterRep, enterWeight, note)
         setVisible(false)
      }else if(resetPassEmail.trim() && validatedEmail){
         handleAddNew(resetPassEmail)
         setVisible(false)
      }
   }

   const FetchData = async () => {
      try{
         const response = await fetch(`https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json`)

         const data: fetchAPI[] = await response.json()

         if (!Array.isArray(data)) {
            return
         }
         setSelectList(data)
         setVisibleList((prev) => [...prev, ...data.slice(0, selectPage)])
      }

      catch(error) {
         console.log(error)
      }
   }

   const fetchMore = () => {
      const oldLength = visibleList.length
      setVisibleList((prev) => [...prev, ...selectList.slice(oldLength, selectPage)])
   }

   const handleScroll = (e: React.UIEvent<HTMLElement>) => {
      const list = e.currentTarget
      const isBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 10

      if(isBottom){
         setSelectPage((prev) => prev + 10)
         fetchMore()
      }
   }

   const emailValidation = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setResetPassEmail(e.target.value)
      const inputEmail = e.target.value

      if(!inputEmail.includes("@")){
         setValidatedEmail(false)
      }
      else{
         setValidatedEmail(true)
      }
      return
   }

   useEffect(() => {
      FetchData()
   },[])

   return(
      <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={() => {setVisible(false)}} className={`fixed inset-0 z-50 min-h-screen grid place-items-center bg-black/30 backdrop-blur-sm`}>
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
                     <Box className='md:my-7 gap-3 text-xl mb-7 mt-5 ml-5 flex place-items-center'>
                           <button onClick={() => {setVisible(false)}}>
                              <ArrowBackIosIcon sx={{fontSize:28}}/>
                           </button>
                           <h1 className='md:text-[2rem] text-2xl font-bold '>{title}</h1>
                     </Box>
                     <Box component='form' onSubmit={(e) => {handleSubmit(e)}} className='md:gap-5 mt-10 gap-2 px-5 flex flex-col'>
                              {title === "Manage Exercise" || title === "Edit Exercise Name" ? (
                                       <>
                                          <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-1 ml-1 text-lg'>{section}</Box>
                                          <Autocomplete
                                             options={filteredList}
                                             getOptionLabel={(option) =>  option.name}
                                             onChange={(e, value) => setSelectedExercise(value?.name || "")}
                                             ListboxProps={{
                                                   onScroll: handleScroll,
                                                   style: { maxHeight: 210, overflow: 'auto' }
                                             }}
                                             renderOption={(props, option, { index }) => (
                                             <li {...props} key={`${option.id}-${index}`}>
                                                   {option.name}
                                             </li>
                                             )}
                                             renderInput={(params) => (
                                             <TextField 
                                                {...params}
                                                variant="outlined"
                                                placeholder='Select An Exercise'
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                sx={{
                                                   color: 'white',
                                                '& .MuiOutlinedInput-root': {
                                                      color: 'white',
                                                      '& .MuiOutlinedInput-notchedOutline': {
                                                            borderColor: 'white',
                                                      },
                                                      '&:hover .MuiOutlinedInput-notchedOutline': {
                                                            borderColor: 'white',
                                                      },
                                                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                            borderColor: 'white',
                                                      },
                                                   },
                                                   '& .MuiAutocomplete-endAdornment svg': {
                                                      color: 'white'
                                                   }
                                                }}
                                             />
                                          )}
                                          />
                                       </>
                              ): title == 'Configure Routine' || title === "Edit Routine Name" ? (
                                 <>
                                    <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-1 ml-1 text-xl'>{section}</Box>
                                    <TextField
                                       id='exerciseName'
                                       placeholder={placeholder}
                                       onChange={(e) => setRoutineName(e.target.value)}
                                       slotProps={{
                                       htmlInput:{
                                          type:'text'}
                                       }}
                                       sx={{
                                          '& input': {
                                                padding: {
                                                   xs: "12px",
                                                   md: "16px"
                                                }
                                          },
                                          ...muiTextArea
                                       }}
                                    />
                                 </>
                              ): title == 'Reset Password' ? (
                                 <>
                                    <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-1 ml-1 text-xl'>{section}</Box>
                                    <TextField
                                       error={validatedEmail? false : true}
                                       helperText={validatedEmail? null : "Please enter a valid email address"}
                                       id='exerciseName'
                                       placeholder={placeholder}
                                       onChange={(e) => emailValidation(e)}
                                       slotProps={{
                                       htmlInput:{
                                          type:'text'}
                                       }}
                                       sx={{
                                          '& input': {
                                                padding: {
                                                   xs: "12px",
                                                   md: "16px"
                                                }
                                          },
                                          ...muiTextArea
                                       }}
                                    />
                                 </>
                              ):(
                                 <>
                                    <Box className='flex gap-2'>
                                       <Box className='flex flex-col gap-1'>
                                          <Box component='label' htmlFor='rep' className='md:text-xl ml-1 text-md'>Enter Rep</Box>
                                          <TextField
                                             onChange={(e) => {setEnterRep(Number(e.target.value))}}
                                             id='rep'
                                             placeholder='0'
                                             slotProps={{
                                                   htmlInput:{
                                                      type:'number',
                                                      step: "any",
                                                      min: 0,
                                                      max: 9999
                                                   }
                                             }}
                                             sx={{
                                                   '& input': {
                                                      padding: {
                                                         xs: "8px",
                                                         md: "16px"
                                                      }
                                                   },
                                                   ...muiTextArea
                                             }}
                                          />
                                       </Box>
                                       <Box className='flex flex-col gap-1'>
                                          <Box component='label' htmlFor='weight' className='md:text-xl ml-1 text-md'>Enter Weight (kg)</Box>
                                          <TextField
                                             onChange={(e) => {setEnterWeight(Number(e.target.value))}}
                                             id='weight'
                                             placeholder='0'
                                             slotProps={{
                                                   htmlInput:{
                                                      type:'number',
                                                      step: "any",
                                                      min: 0,
                                                      max: 9999
                                                   }
                                             }}
                                             sx={{
                                                   '& input': {
                                                      padding: {
                                                         xs: "8px",
                                                         md: "16px"
                                                      }
                                                   },
                                                   ...muiTextArea
                                             }}
                                          />
                                       </Box>
                                 </Box>
                                 <Box className='flex flex-col mt-1'>
                                       <Box component='label' htmlFor='weight' className='md:text-xl ml-1 text-md mb-1'>Note</Box>
                                       <TextField
                                          id='note'
                                          placeholder='Add your record note?'
                                          onChange={(e) => setNote(e.target.value)}
                                          slotProps={{
                                          htmlInput:{
                                             type:'text'}
                                          }}
                                          sx={{
                                             '& input': {
                                                   padding: {
                                                      xs: "8px",
                                                      md: "16px"
                                                   }
                                             },
                                             ...muiTextArea
                                          }}
                                       />
                                 </Box>
                                 </>
                              )}
                              <button type='submit' className={` ${title == 'Set New Record' ? 'my-[40px] md:my-[50px]' : 'my-[100px] md:my-[140px]'}`}>
                                 <AddNewButton title='Confirm'/>
                              </button>
                     </Box>
                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
    )
}