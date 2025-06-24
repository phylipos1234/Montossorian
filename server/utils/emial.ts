import nodemailer from 'nodemailer'
import AppError from './appError'

interface EmailOptions {
  email: string
  subject: string
  message: string,
  senderName?:string
}

const receiveEmail = async (options: EmailOptions): Promise<void> => { 
  // 1) Create a transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  })

  // 2) Define the email options
  const mailOptions = {
    from: options.email,  // User's email
    to: process.env.EMAIL_USERNAME,  // Your email
    replyTo: options.email,  // Reply-to user's email
    subject: options.subject,
  
    html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            
            <p>Hello,</p>
            <p>You have received a new message from the Contact Us page on your website.</p>
            <hr />
            <p><strong>Sender's Name:</strong> ${options.senderName}</p>
            <p><strong>Sender's Email:</strong> <a href="mailto:${options.email}">${options.email}</a></p>
           
            <p><strong>Message:</strong></p>
            <p>${options.message}</p>
            
           
            <hr />
            <p>Best regards,<br>${options.senderName}</p>
        </div>
    `
};

  try {
    // 3) Actually send the email
    await transporter.sendMail(mailOptions)
  } catch (error) {
    if (
      (error as any).code === 'ENOTFOUND' ||
      (error as any).code === 'EENVELOPE'
    ) {
      throw new AppError('Email address not found', 404)
    }

    throw error
  }
}

interface EmailOptionsT {
  email: string
  subject: string
  message?: any,
  receiverName?:string
}


export const sendEmail = async (options: EmailOptionsT): Promise<void> => { 
 
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  })


  const mailOptions = {
    from: process.env.EMAIL_USERNAME,  
    to: options.email,  
    replyTo: options.email,  
    subject: options.subject,
  
    html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            
            <p>Hello, ${options.receiverName}</p>
            <h3> Grate News, </h3>
          
            <h2>Your account has been appoved</h2>
            <p> Now You can log in to your account , thank you. </p>
            <hr />
           
           
            
            
           
            <hr />
            <p>Best regards,<br>Montossorian School</p>
        </div>
    `
};

  try {
    // 3) Actually send the email
    await transporter.sendMail(mailOptions)
    console.log("email sent succefully")
  } catch (error) {
    if (
      (error as any).code === 'ENOTFOUND' ||
      (error as any).code === 'EENVELOPE'
    ) {
      throw new AppError('Email address not found', 404)
    }

    throw error
  }
}

interface UserEmailOptionsT {
  email: string
  subject: string
  message?: any,
  receiverName?:string
}


export const sendActivateEmail = async (options: UserEmailOptionsT): Promise<void> => { 
 
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  })


  const mailOptions = {
    from: process.env.EMAIL_USERNAME,  
    to: options.email,  
    replyTo: options.email,  
    subject: options.subject,
  
    html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            
            <p>Hello, ${options.receiverName}</p>
            <h3> Grate News, </h3>
          
            <h2>Your account has been Activated</h2>
            <p> Now You can log in to your account , thank you. </p>
            <hr />
           
           
            
            
           
            <hr />
            <p>Best regards,<br>Montossorian School</p>
        </div>
    `
};

  try {
    // 3) Actually send the email
    await transporter.sendMail(mailOptions)
    console.log("email sent succefully")
  } catch (error) {
    if (
      (error as any).code === 'ENOTFOUND' ||
      (error as any).code === 'EENVELOPE'
    ) {
      throw new AppError('Email address not found', 404)
    }

    throw error
  }
}


export const sendDeActivateEmail = async (options: UserEmailOptionsT): Promise<void> => { 
 
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  })


  const mailOptions = {
    from: process.env.EMAIL_USERNAME,  
    to: options.email,  
    replyTo: options.email,  
    subject: options.subject,
  
    html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            
            <p>Hello, ${options.receiverName}</p>
            <h3> Bad News, </h3>
          
            <h2>We regret to inform you that your account has been deactivated.</h2>
            <p>Until your account is activated again, you nolonger can login to your account  , thank you. </p>
            <hr />
           
           
            
            
           
            <hr />
            <p>Best regards,<br>Montossorian School</p>
        </div>
    `
};

  try {
    // 3) Actually send the email
    await transporter.sendMail(mailOptions)
    console.log("email sent succefully")
  } catch (error) {
    if (
      (error as any).code === 'ENOTFOUND' ||
      (error as any).code === 'EENVELOPE'
    ) {
      throw new AppError('Email address not found', 404)
    }

    throw error
  }
}












export const sendPasswordEmail = async (options: EmailOptionsT): Promise<void> => { 
 
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  })


  const mailOptions = {
    from: process.env.EMAIL_USERNAME,  
    to: options.email,  
    replyTo: options.email,  
    subject: options.subject,
  
    html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            
            <p>Hello, ${options.receiverName}</p>
           
          
            <h2>here is your credientials</h2>
            <h2> your username: ${options.message.username}</h2>
            <h2> your password: ${options.message.password}</h2>
            <p> Now You can log in to your account , thank you. </p>
            <hr />
           
           
            
            
           
            <hr />
            <p>Best regards,<br>Montossorian School</p>
        </div>
    `
};

  try {
    // 3) Actually send the email
    await transporter.sendMail(mailOptions)
    console.log("email sent succefully")
  } catch (error) {
    if (
      (error as any).code === 'ENOTFOUND' ||
      (error as any).code === 'EENVELOPE'
    ) {
      throw new AppError('Email address not found', 404)
    }

    throw error
  }
}


interface OtpEmailOptionsT {
  email: string
  subject: string
  resetOtp: string
  receiverName?: string
  message?: any
}

export const sendOtpEmail = async (options: OtpEmailOptionsT): Promise<void> => { 
 
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  })


  const mailOptions = {
    from: process.env.EMAIL_USERNAME,  
    to: options.email,  
    replyTo: options.email,  
    subject: options.subject,
  
    html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <hr />
            <p>Hello, ${options.receiverName}</p>
            <p>
You recently requested to reset your password for your Montossorian School account. Please use the following One-Time Password (OTP) to verify your email address:

</p>
            <h2> 🔐 Your OTP Code is : ${options.resetOtp}</h2>
            <p>Please use this code to verify your account.</p>
            <p>Note: This code is valid for 10 minutes.</p>

            
           
            <hr />
            <p>If you did not request this change, please ignore this email.</p>
            <hr />
            <p>Best regards,<br>Montossorian School</p>
        </div>
    `
};

  try {
    // 3) Actually send the email
    await transporter.sendMail(mailOptions)
    console.log("email sent succefully")
  } catch (error) {
    if (
      (error as any).code === 'ENOTFOUND' ||
      (error as any).code === 'EENVELOPE'
    ) {
      throw new AppError('Email address not found', 404)
    }

    throw error
  }
}




export default receiveEmail
