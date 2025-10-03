'use server'

// Resend
import { Resend } from 'resend'

export const sendEmail = async (subject: string, message: string, email:string) => {

   const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY)

   const html = `
   <!DOCTYPE html>
   <html>
   <head>
      <meta charset="UTF-8">
      <title>${subject}</title>
      <style>
         body {
            font-family: Arial, sans-serif;
            line-height: 1.5;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
         }
         .header {
            border-bottom: 2px solid #42a5f5;
            padding-bottom: 10px;
            margin-bottom: 20px;
         }
         .title {
            font-size: 24px;
            font-weight: bold;
            color: #42a5f5;
            margin: 0;
         }
         .subtitle {
            color: #666;
            font-size: 14px;
            margin: 5px 0 0 0;
         }
         .field {
            margin-bottom: 15px;
         }
         .label {
            font-weight: bold;
            color: #555;
            margin-bottom: 5px;
         }
         .value {
            background: #f5f5f5;
            padding: 10px;
            border-left: 3px solid #42a5f5;
            margin-bottom: 10px;
         }
         .message {
            background: #f5f5f5;
            padding: 15px;
            border-left: 3px solid #42a5f5;
            white-space: pre-wrap;
         }
         .footer {
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 12px;
         }
      </style>
   </head>
   <body>
      <div class="header">
         <h1 class="title">LiftSesh Feedback</h1>
      </div>
      
      <div class="field">
         <div class="label">From:</div>
         <div class="value">${email}</div>
      </div>
      
      <div class="field">
         <div class="label">Message:</div>
         <div class="message">${message}</div>
      </div>
      
      <div class="footer">
         <p>Received: ${new Date().toLocaleString('en-US', { 
            timeZone: 'Asia/Bangkok',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
         })}</p>
         <p>Sent from Liftsesh</p>
      </div>
   </body>
   </html>
   `

   const { data, error } = await resend.emails.send({
      from:`${subject} <onboarding@resend.dev>`,
      to: 'liftsesh0@gmail.com',
      subject,
      html
   })

   return { data, error }
   
}