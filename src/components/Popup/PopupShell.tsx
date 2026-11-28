'use client'
// React
import { useEffect } from 'react'
// Framer Motion
import { motion } from 'framer-motion'
// Mui
import CloseIcon from '@mui/icons-material/Close'

interface PopupShellProps {
   onDismiss: () => void
   title?: React.ReactNode
   /** Optional leading element in the header, e.g. a back button or status icon */
   leading?: React.ReactNode
   /** Extra elements on the right side of the header, before the close button */
   actions?: React.ReactNode
   className?: string
   children: React.ReactNode
   hideClose?: boolean
}

/**
 * Shared overlay + panel used by every popup. Render it as the direct child of
 * <AnimatePresence> so the enter/exit motion runs.
 */
export default function PopupShell({ onDismiss, title, leading, actions, className = '', children, hideClose = false }: PopupShellProps) {

   useEffect(() => {
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onDismiss() }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
   }, [onDismiss])

   return (
      <motion.div
         onClick={onDismiss}
         className='fixed inset-0 z-50 grid place-items-center p-4 bg-black/60 backdrop-blur-[2px]'
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         exit={{ opacity: 0 }}
         transition={{ duration: 0.18 }}
      >
         <motion.div
            role='dialog'
            aria-modal='true'
            onClick={(e) => e.stopPropagation()}
            className={`relative flex flex-col w-full max-h-[calc(100dvh-2rem)] rounded-2xl bg-ls-surface border border-white/[0.08] text-ls-ink shadow-modern select-none ${className}`}
            initial={{ y: 12, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 8, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
         >
            {(title || !hideClose) && (
               <div className='flex items-center gap-3 px-5 pt-5 pb-4 md:px-6 md:pt-6'>
                  {leading}
                  {title && <h2 className='flex-1 min-w-0 truncate text-lg md:text-xl font-semibold tracking-tight'>{title}</h2>}
                  {actions}
                  {!hideClose && (
                     <button type='button' onClick={onDismiss} aria-label='Close' className='ls-icon-btn -mr-2 ml-auto'>
                        <CloseIcon sx={{ fontSize: 20 }} />
                     </button>
                  )}
               </div>
            )}
            {children}
         </motion.div>
      </motion.div>
   )
}
