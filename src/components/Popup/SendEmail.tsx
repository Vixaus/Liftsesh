'use client'

// React
import { useState } from 'react';
// Mui
import { Box } from "@mui/material"
// Framer motion
import { AnimatePresence } from "framer-motion";
import PopupShell from './PopupShell';
// Action
import { sendEmail } from '@/src/app/action/resendAction'

interface check{
   onClose: () => void
   email: string
   subject: string
   setAlertTable: (e: any) => void
   setStartInterval: (e: any) => void
}

const Page = ({ onClose, email, subject, setAlertTable, setStartInterval }: check) => {

  const [visible, setVisible] = useState(true)
  const [message, setMessage] = useState<string>("")
  const [sending, setSending] = useState<boolean>(false)

  const handleCancel = () => {
    setVisible(false)
  }

  const handleSend = async () => {
      setSending(true)
      const { error } = await sendEmail(subject, message, email)
      setSending(false)
      if(error){
        setAlertTable([{id: Date.now(), message: 'Failed to send email', alertType: 'error'}])
      }
      else{
        setAlertTable([{id: Date.now(), message: 'Successfully sent email', alertType: 'success'}])
        setVisible(false)
      }
      setStartInterval(true)
  }

  const kind = subject.replace(/^Liftsesh\s*/, '')
  const meta = 'flex items-baseline gap-3 py-2.5 border-b border-white/[0.06] text-sm'

  return (
   <AnimatePresence onExitComplete={() =>setTimeout(() => {onClose()}, 200)}>
     { visible && (
      <PopupShell key='send' onDismiss={handleCancel} title={`Send ${kind}`} className='max-w-[620px] h-[min(640px,90dvh)]'>
         <Box className='flex-1 min-h-0 flex flex-col px-5 md:px-6'>
            <Box className={meta}>
               <span className='w-16 shrink-0 text-ls-subtle'>To</span>
               <span className='text-ls-ink truncate'>feedback@liftsesh.fit</span>
            </Box>
            <Box className={meta}>
               <span className='w-16 shrink-0 text-ls-subtle'>From</span>
               <span className='text-ls-ink truncate'>{email}</span>
            </Box>
            <Box className={meta}>
               <span className='w-16 shrink-0 text-ls-subtle'>Subject</span>
               <span className='text-ls-ink truncate'>{subject}</span>
            </Box>

            <label htmlFor='sendEmailMessage' className='sr-only'>Message</label>
            <textarea
               id='sendEmailMessage'
               autoFocus
               placeholder="Tell us about your experience with Liftsesh..."
               onChange={(e) => setMessage(e.target.value)}
               className='flex-1 min-h-[160px] mt-4 w-full rounded-xl bg-white/[0.04] border border-white/[0.14] px-4 py-3 text-[15px] leading-relaxed text-ls-ink placeholder:text-ls-subtle
                          focus:outline-none focus:border-ls-accent-ink focus:bg-white/[0.06] transition-colors resize-none custom-scrollbar select-text'
            />
         </Box>
         <Box className='flex justify-end gap-2 px-5 py-4 md:px-6'>
            <button type='button' onClick={handleCancel} className='ls-btn-secondary'>
               Cancel
            </button>
            <button type='button' onClick={handleSend} disabled={sending || !message.trim()} className='ls-btn-primary min-w-[96px]'>
               {sending ? 'Sending…' : 'Send'}
            </button>
         </Box>
      </PopupShell>
      )}
   </AnimatePresence>

  )
}

export default Page
