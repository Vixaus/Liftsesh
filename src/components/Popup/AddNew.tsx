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
import { AddNewButton } from '../AddNewButton';

interface check{
   onClose: () => void
   handleAddNew?: (name: string) => void
   handleNewRecord?: (rep: number, weight: number, note: string) => void
   vis: boolean
   title: string
   buttonTitle?: string
   section?: string
   placeholder?: string
}

interface fetchAPI {
   name: string
   id: string
}

export default function AddNew({onClose, handleAddNew = () => {}, handleNewRecord = () => {}, vis, title, buttonTitle, section, placeholder}:check){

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
      const fetchData = async () => {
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
            return
         }
      }
      fetchData()
   },[selectPage])

   return(
      <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={() => {setVisible(false)}} className={`fixed inset-0 z-50 min-h-screen grid place-items-center bg-black/5 backdrop-blur-sm`}>
                  <motion.div
                     layout
                     onClick={(e) => {e.stopPropagation()}}
                     className='md:size-[500px] w-[325px] h-[400px] p-6 rounded-2xl bg-gray-800 flex flex-col text-white shadow-modern select-none' 
                     key='New'
                     initial={{ y: 40, opacity: 0, scale: 0.95}}
                     animate={{ y: 0, opacity: 1, scale: 1}}
                     exit={{ y: 40, opacity: 0, scale: 0.95}}
                     transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                     <Box className='md:my-7 gap-4 text-xl mb-7 mt-2 ml-2 flex place-items-center'>
                        <button 
                           onClick={() => {setVisible(false)}}
                           className='p-2 rounded-full hover:bg-white/10 transition-all duration-200 hover-scale-105'
                        >
                           <ArrowBackIosIcon sx={{fontSize:28, color: 'lightblue'}}/>
                        </button>
                        <h2 className='md:text-[2rem] text-2xl font-bold bg-gradient-to-r from-primary-100 to-secondary-100 bg-clip-text text-transparent'>{title}</h2>
                     </Box>
                     <Box component='form' onSubmit={(e) => {handleSubmit(e)}} className='md:gap-6 mt-6 gap-3 px-3 flex flex-col'>
                        {title === "Add New Exercise" || title === "Edit Exercise Name" ? (
                           <>
                              <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-2 ml-1 text-lg font-semibold text-white/90'>{section}</Box>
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
                        ): title == 'Add New Routine' || title === "Edit Routine Name" ? (
                           <>
                              <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-2 ml-1 text-xl font-semibold text-white/90'>{section}</Box>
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
                              <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-2 ml-1 text-xl font-semibold text-white/90'>{section}</Box>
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
                                    <Box component='label' htmlFor='rep' className='md:text-xl ml-1 text-md font-semibold text-white/90'>Enter Rep</Box>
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
                                    <Box component='label' htmlFor='weight' className='md:text-xl ml-1 text-md font-semibold text-white/90'>Enter Weight (kg)</Box>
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
                                 <Box component='label' htmlFor='weight' className='md:text-xl ml-1 text-md mb-1 font-semibold text-white/90'>Note</Box>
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
                        <Box className={` ${title == 'Set New Record' ? 'my-8 md:my-10' : 'my-16 md:my-20'}`}>
                           <AddNewButton handleClick={handleSubmit} buttonTitle={buttonTitle}/>
                        </Box>
                     </Box>
                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
    )
}