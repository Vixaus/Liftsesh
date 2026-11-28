'use client'
// React
import { useEffect, useState } from 'react'
// Framer Motion
import { AnimatePresence } from 'framer-motion'
// Mui
import { Box, Autocomplete } from '@mui/material'
import { muiTextArea } from '../../lib/muiTextArea'
import TextField from '@mui/material/TextField';
// Component
import { AddNewButton } from '../AddNewButton';
import InputComponent from '../InputComponent';
import PopupShell from './PopupShell';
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
   const [displayedCount, setDisplayedCount] = useState<number>(20)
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
      const isBottom = list.scrollTop + list.clientHeight >= list.scrollHeight


      if(isBottom && displayedCount < filteredList.length){
         setDisplayedCount((prev) => Math.min(prev + 50, filteredList.length))
         setScrollPosition(list.scrollTop)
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

   const numberField = {
      ...muiTextArea,
      '& input[type=number]': { MozAppearance: 'textfield' },
      '& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button': { WebkitAppearance: 'none', margin: 0 },
   }

   return(
      <AnimatePresence onExitComplete={onClose}>
         {visible && (
            <PopupShell key='New' onDismiss={() => setVisible(false)} title={title} className='max-w-[460px]'>
               <Box component='form' onSubmit={(e) => {handleSubmit(e)}} className='flex flex-col gap-5 px-5 pb-5 md:px-6 md:pb-6'>
                  {title === "Add New Exercise" || title === "Edit Exercise Name"? (
                     createOwnExercise ? (
                        <InputComponent id='exerciseName' section='Create My Own Exercise' placeholder='Enter An Exercise Name' onChangeValue={(value) => setSelectedExercise(String(value))}
                        closeIcon={() => setCreateOwnExercise(false)} />
                     ) : (
                        <Box className='flex flex-col gap-2'>
                           <Box component='label' htmlFor='exerciseName' className='ls-label'>{section}</Box>
                           <Autocomplete
                              id='exerciseName'
                              options={displayedList}
                              getOptionLabel={(option) =>  option.name}
                              onChange={(e, value) => handleExerciseOnChange(e, value)}
                              noOptionsText="No Exercise"
                              renderOption={(props, option, { index }) => (
                              <li {...props} key={`${option.id}-${index}`}
                                 className={`${props.className} ${option.id === 'createNewExercise' ? '!text-ls-accent-ink !font-medium' : ''}`}>
                                 {option.name}
                              </li>
                              )}
                              renderInput={(params) => (
                              <TextField
                                 {...params}
                                 autoFocus
                                 variant="outlined"
                                 placeholder='Search exercises'
                                 onChange={(e) => setSearchQuery(e.target.value)}
                                 sx={muiTextArea}
                              />
                           )}
                           slotProps={{
                              listbox: {
                                 onScroll: handleScroll,
                                 style: { maxHeight: 240, overflow: 'auto' },
                                 className: 'custom-scrollbar',
                              }
                           }}
                           />
                        </Box>
                     )
                  ) : title == 'Add New Routine' || title === "Edit Routine Name"? (
                     <InputComponent id='routineName' section={section ?? "Routine Name"} placeholder={placeholder ?? ""} onChangeValue={(value) => setRoutineName(String(value))} />
                  ): title == 'Reset Password' ? (
                     <InputComponent id='resetPassword' section="Email" placeholder={placeholder ?? ""} onChangeValue={(value) => emailValidation({target: {value}} as React.ChangeEvent<HTMLInputElement>)} validatedEmail={validatedEmail} />
                  ) : title === "Add New Weight"  || title === "Edit Weight" ? (
                     <InputComponent id='weight' section="Weight" placeholder={placeholder ?? ""} onChangeValue={(value) => setWeight(Number(value))} />
                  ) : (
                     <>
                        <Box className='grid grid-cols-2 gap-3'>
                           <Box className='flex flex-col gap-2'>
                              <Box component='label' htmlFor='rep' className='ls-label'>Reps</Box>
                              <TextField
                                 autoFocus
                                 onChange={(e) => {setEnterRep(Number(e.target.value))}}
                                 id='rep'
                                 placeholder='0'
                                 slotProps={{
                                       htmlInput:{
                                          type:'number',
                                          inputMode: 'numeric',
                                          step: "any",
                                          min: 0,
                                          max: 9999
                                       }
                                 }}
                                 sx={numberField}
                              />
                           </Box>
                           <Box className='flex flex-col gap-2'>
                              <Box component='label' htmlFor='weight' className='ls-label'>Weight ({unit_measure})</Box>
                              <TextField
                                 onChange={(e) => {setEnterWeight(Number(e.target.value))}}
                                 id='weight'
                                 placeholder='0'
                                 slotProps={{
                                       htmlInput:{
                                          type:'number',
                                          inputMode: 'decimal',
                                          step: "any",
                                          min: 0,
                                          max: 9999
                                       }
                                 }}
                                 sx={numberField}
                              />
                           </Box>
                        </Box>
                        <Box className='flex flex-col gap-2'>
                           <Box component='label' htmlFor='note' className='ls-label'>Note <span className='text-ls-subtle font-normal'>(optional)</span></Box>
                           <TextField
                              id='note'
                              placeholder='Add your record note?'
                              onChange={(e) => setNote(e.target.value)}
                              slotProps={{
                              htmlInput:{
                                 type:'text'}
                              }}
                              sx={muiTextArea}
                           />
                        </Box>
                     </>
                  )}
                  <Box className='mt-2'>
                     <AddNewButton handleClick={handleSubmit} buttonTitle={buttonTitle}/>
                  </Box>
               </Box>
            </PopupShell>
         )}
      </AnimatePresence>
    )
}
