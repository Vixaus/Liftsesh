'use client'
// React
import { useEffect, useState } from 'react'
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { Box, Autocomplete } from '@mui/material'
import { muiTextArea } from '../../lib/muiTextArea'
import TextField from '@mui/material/TextField';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Component
import { AddNewButton } from '../AddNewButton';
import InputComponent from '../InputComponent';
// Lib
import { validateEmail } from '../../lib/validation'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

type alert = 'success' | 'info' | 'warning' | 'error'

interface check{
   onClose: () => void
   handleAddNew?: (name: string | number) => void
   handleNewRecord?: (rep: number, weight: number, note: string) => void
   setAlertTable?: (e: checkAlert[]) => void
   setStartInterval?: (e: boolean) => void
   vis: boolean
   title: string
   buttonTitle?: string
   section?: string
   placeholder?: string
   unit_measure?: string
}

interface fetchAPI {
   name: string
   id: string
}

export default function AddNew({onClose, handleAddNew = () => {}, handleNewRecord = () => {}, vis, title, buttonTitle, section, placeholder, setAlertTable, setStartInterval, unit_measure}:check){

   const [routineName, setRoutineName] = useState<string>("")
   const [resetPassEmail, setResetPassEmail] = useState<string>("")
   const [visible, setVisible] = useState<boolean>(vis)
   const [selectedExercise, setSelectedExercise] = useState<string>("")
   const [selectList, setSelectList] = useState<fetchAPI[]>([{name: 'Create My Own Exercise', id: 'createNewExercise'}])
   const [createOwnExercise, setCreateOwnExercise] = useState<boolean>(false)
   const [displayedCount, setDisplayedCount] = useState<number>(10)
   const [searchQuery, setSearchQuery] = useState("")
   const [enterRep, setEnterRep] = useState<number>(0)
   const [enterWeight, setEnterWeight] = useState<number>(0)
   const [note, setNote] = useState<string>("")
   const [validatedEmail, setValidatedEmail] = useState<boolean>(true)
   const [scrollPosition, setScrollPosition] = useState<number>(0)
   const [weight, setWeight] = useState<number>(0)

   const filteredList = selectList
      .filter((ex) => ex.name.toLowerCase().includes(searchQuery.toLowerCase()))

   const displayedList = filteredList.slice(0, displayedCount)

   const handleSubmit = (e: any) => {
      e.preventDefault()

      if(routineName.trim()){
         handleAddNew(routineName)
         setVisible(false)
      }
      else if(selectedExercise.trim() && selectedExercise !== 'Create My Own Exercise'){
         handleAddNew(selectedExercise)
         setVisible(false)
      }else if(enterRep && enterWeight){
         handleNewRecord(enterRep, enterWeight, note)
         setVisible(false)
      }else if(resetPassEmail.trim() && validatedEmail){
         setVisible(false)
         handleAddNew(resetPassEmail)
      }else if(weight){
         handleAddNew(weight)
         setVisible(false)
      }
      else{
         setAlertTable?.([{id: Date.now(), message: 'This Field Cant Be Empty', alertType: 'error'}])
         setStartInterval?.(true)
      }
   }

   const handleScroll = (e: React.UIEvent<HTMLElement>) => {
      const list = e.currentTarget
      const isBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 10

      // Save current scroll position
      setScrollPosition(list.scrollTop)

      if(isBottom && displayedCount < filteredList.length){
         setDisplayedCount((prev) => Math.min(prev + 20, filteredList.length))
      }
   }

   const emailValidation = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setResetPassEmail(e.target.value)
      const inputEmail = e.target.value

      const validation = validateEmail(inputEmail)
      setValidatedEmail(validation.isValid)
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
            setSelectList((e) => [...e, ...data])
         }

         catch(error) {
            console.log(error)
            return
         }
      }
      fetchData()
   },[])

   // Reset displayedCount when search query changes
   useEffect(() => {
      setDisplayedCount(10)
      setScrollPosition(0)
   }, [searchQuery])

   // Restore scroll position after displayedCount changes
   useEffect(() => {
      if (scrollPosition > 0) {
         // Use setTimeout to ensure DOM is updated
         setTimeout(() => {
            const listElement = document.querySelector('.MuiAutocomplete-listbox')
            if (listElement) {
               listElement.scrollTop = scrollPosition
            }
         }, 0)
      }
   }, [displayedCount, scrollPosition])

   const handleExerciseOnChange = (e: any, value: any) => {
      setSelectedExercise(value?.name || "")
      if(value?.id === 'createNewExercise'){
         setCreateOwnExercise(true)
      }
      return
   }

   return(
      <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={() => {setVisible(false)}} className={`fixed inset-0 z-50 min-h-screen grid place-items-center bg-black/5 backdrop-blur-md`}>
                  <motion.div
                     layout
                     onClick={(e) => {e.stopPropagation()}}
                     className='md:size-[500px] w-[325px] h-[400px] p-6 rounded-2xl bg-[#0E1E37] flex flex-col text-white shadow-glow select-none' 
                     key='New'
                     initial={{ y: 40, opacity: 0, scale: 0.95}}
                     animate={{ y: 0, opacity: 1, scale: 1}}
                     exit={{ y: 40, opacity: 0, scale: 0.95}}
                     transition={{ duration: 0.1, ease: "easeOut" }}
                  >
                     <Box className='md:my-7 gap-2 text-xl mb-7 mt-2 ml-2 flex place-items-center'>
                        <button 
                           onClick={() => {setVisible(false)}}
                           className='p-2 rounded-full hover:bg-white/10 transition-all duration-200 hover-scale-105'
                        >
                           <ArrowBackIosIcon sx={{fontSize:28, color: 'lightblue'}}/>
                        </button>
                        <h2 className='md:text-[2rem] text-2xl font-bold text-white'>{title}</h2>
                     </Box>
                     <Box component='form' onSubmit={(e) => {handleSubmit(e)}} className='md:gap-6 mt-6 gap-3 px-3 flex flex-col'>
                        {title === "Add New Exercise" || title === "Edit Exercise Name"? (
                           createOwnExercise ? (
                             <>
                                 <InputComponent id='exerciseName' section='Create My Own Exercise' placeholder='Enter An Exercise Name' onChangeValue={(value) => setSelectedExercise(String(value))} 
                                 closeIcon={() => setCreateOwnExercise(false)} />
                             </>
                           ) : (
                              <>
                                 <Box component='label' htmlFor='exerciseName' className='md:text-[1.5rem] md:mb-2 ml-1 text-lg font-semibold text-white/90'>{section}</Box>
                                 <Autocomplete
                                    options={displayedList}
                                    getOptionLabel={(option) =>  option.name}
                                    onChange={(e, value) => handleExerciseOnChange(e, value)}
                                    noOptionsText="No Exercise"
                                    renderOption={(props, option, { index }) => (
                                    <li {...props} key={`${option.id}-${index}`}>
                                       <span style={{ color: 'white' }}>{option.name}</span>
                                    </li>
                                    )}
                                    renderInput={(params) => (
                                    <TextField 
                                       {...params}
                                       variant="outlined"
                                       placeholder='Select An Exercise'
                                       onChange={(e) => setSearchQuery(e.target.value)}
                                       sx={{
                                          '& .MuiOutlinedInput-root': {
                                             backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                             borderRadius: '16px',
                                             border: '1px solid rgba(255, 255, 255, 0.1)',
                                             backdropFilter: 'blur(10px)',
                                             color: 'white',
                                             fontSize: { xs: '1rem', md: '1.1rem' },
                                             fontWeight: '600',
                                             padding: { md: '10px' },
                                             transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                             '&:hover': {
                                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                                borderColor: 'rgba(66, 165, 245, 0.3)',
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 8px 25px rgba(66, 165, 245, 0.2)',
                                             },
                                             '&.Mui-focused': {
                                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                                borderColor: '#42a5f5',
                                                boxShadow: '0 8px 25px rgba(66, 165, 245, 0.4)',
                                                transform: 'translateY(-2px)',
                                             },
                                             '& fieldset': {
                                                border: 'none',
                                             },
                                             '& input': {
                                                color: 'white',
                                                padding: { xs: '12px', md: '20px' },
                                                '&::placeholder': {
                                                   color: 'rgba(255, 255, 255, 0.7)',
                                                   opacity: 1,
                                                }
                                             }
                                          },
                                          '& .MuiAutocomplete-endAdornment svg': {
                                             color: 'rgba(255, 255, 255, 0.7)',
                                             fontSize: { xs: '1.5rem', md: '1.8rem' },
                                             right: '12px',
                                             transition: 'all 0.3s ease',
                                          },
                                          '&:hover .MuiAutocomplete-endAdornment svg': {
                                             color: '#42a5f5',
                                             transform: 'scale(1.1)',
                                          },
                                          '& .MuiAutocomplete-noOptions': {
                                             color: '#42a5f5 !important',
                                             fontSize: { xs: '1rem', md: '1.1rem' },
                                             fontWeight: '500',
                                             padding: { xs: '8px 16px', md: '12px 20px' },
                                             textAlign: 'center'
                                          }
                                       }}
                                    />
                                 )}
                                 slotProps={{
                                    paper: {
                                       component: ({ children, ...other }) => (
                                          <div
                                             {...other}
                                             style={{
                                                backgroundColor: 'rgba(30, 30, 30, 0.95)',
                                                backdropFilter: 'blur(20px)',
                                                borderRadius: '16px',
                                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                                                marginTop: '8px',
                                             }}
                                          >
                                             {children}
                                          </div>
                                       )
                                    },
                                    listbox: {
                                       onScroll: handleScroll,
                                       style: { maxHeight: 210, overflow: 'auto' },
                                       className: 'custom-scrollbar',
                                       sx: {
                                          '& .MuiAutocomplete-option': {
                                             color: 'white',
                                             fontSize: { xs: '1rem', md: '1.1rem' },
                                             fontWeight: '500',
                                             padding: { xs: '8px 16px', md: '12px 20px' },
                                             borderRadius: '12px',
                                             margin: '4px 8px',
                                             transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                             '&:hover': {
                                                backgroundColor: 'rgba(66, 165, 245, 0.15)',
                                                boxShadow: '0 4px 12px rgba(66, 165, 245, 0.2)',
                                             },
                                             '&.Mui-focused': {
                                                backgroundColor: 'rgba(66, 165, 245, 0.2)',
                                                color: '#42a5f5',
                                                fontWeight: '600',
                                             },
                                             '& .MuiAutocomplete-noOptions': {
                                                color: '#42a5f5',
                                                fontWeight: 600,
                                                textAlign: 'center',
                                                padding: '12px',
                                             },
                                          },
                                       }
                                    }
                                 }}
                                 />
                              </>
                           )
                        ) : title == 'Add New Routine' || title === "Edit Routine Name"? (
                           <>
                             <InputComponent id='routineName' section="Create My Own Routine" placeholder={placeholder ?? ""} onChangeValue={(value) => setRoutineName(String(value))} />
                           </>
                        ): title == 'Reset Password' ? (
                           <>
                              <InputComponent id='resetPassword' section="Reset Password" placeholder={placeholder ?? ""} onChangeValue={(value) => emailValidation({target: {value}} as React.ChangeEvent<HTMLInputElement>)} validatedEmail={validatedEmail} />
                           </>
                        ) : title === "Add New Weight"  || title === "Edit Weight" ? (
                           <InputComponent id='weight' section="Weight" placeholder={placeholder ?? ""} onChangeValue={(value) => setWeight(Number(value))} />
                        ) : (
                           <>
                              <Box className='flex gap-2'>
                                 <Box className='flex flex-col gap-1'>
                                    <Box component='label' htmlFor='rep' className='md:text-xl ml-1 text-sm font-semibold text-white/90'>Enter Rep</Box>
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
                                                   xs: "10px",
                                                   md: "16px"
                                                }
                                             },
                                             ...muiTextArea
                                       }}
                                    />
                                 </Box>
                                 <Box className='flex flex-col gap-1'>
                                    <Box component='label' htmlFor='weight' className='md:text-xl ml-1 text-sm font-semibold text-white/90'>Enter Weight ({unit_measure})</Box>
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
                                                   xs: "10px",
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
                                                xs: "10px",
                                                md: "16px"
                                             }
                                       },
                                       ...muiTextArea
                                    }}
                                 />
                              </Box>
                           </>
                        )}
                        <Box className={` ${title == 'Set New Record' ? 'my-8 md:my-10' : 'my-20 md:my-24'}`}>
                           <AddNewButton handleClick={handleSubmit} buttonTitle={buttonTitle}/>
                        </Box>
                     </Box>
                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
    )
}