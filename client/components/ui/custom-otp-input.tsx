"use client"

import React, { useState, useRef, useEffect } from 'react'
import { cn } from "@/lib/utils"

interface CustomOtpInputProps {
  length?: number
  onChange: (otp: string) => void
  className?: string
  inputClassName?: string
}

const CustomOtpInput = React.forwardRef<HTMLDivElement, CustomOtpInputProps>(
  ({ length = 6, onChange, className, inputClassName }, ref) => {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(''))
    const inputRefs = useRef<HTMLInputElement[]>([])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
      const value = e.target.value
      
      // Only allow single digit input
      if (/^[0-9]$/.test(value) || value === '') {
        const newOtp = [...otp]
        newOtp[index] = value
        setOtp(newOtp)
        
        // Combine all digits and call onChange
        onChange(newOtp.join(''))
        
        // Move to next input if a digit was entered
        if (value && index < length - 1) {
          inputRefs.current[index + 1]?.focus()
        }
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
      // Handle backspace
      if (e.key === 'Backspace' && !otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault()
      const pasteData = e.clipboardData.getData('text/plain').slice(0, length)
      if (/^[0-9]+$/.test(pasteData)) {
        const newOtp = [...otp]
        pasteData.split('').forEach((char, i) => {
          if (i < length) {
            newOtp[i] = char
          }
        })
        setOtp(newOtp)
        onChange(newOtp.join(''))
      }
    }

    return (
      <div ref={ref} className={cn("flex items-center gap-2", className)}>
        {otp.map((digit, index) => (
          <input
            key={index}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            ref={(el) => {
              if (el) inputRefs.current[index] = el
            }}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-md border border-input bg-background text-center text-lg shadow-sm transition-all",
              "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
              "disabled:cursor-not-allowed disabled:opacity-50",
              inputClassName
            )}
          />
        ))}
      </div>
    )
  }
)

CustomOtpInput.displayName = "CustomOtpInput"

export { CustomOtpInput }