// Email validation
export const validateEmail = (email: string): { isValid: boolean; message: string } => {
  if (!email.trim()) {
    return { isValid: false, message: "Email is required" }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { isValid: false, message: "Please enter a valid email address" }
  }

  // Check for common typos in domain
  const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com']
  const domain = email.split('@')[1]?.toLowerCase()
  
  if (domain && !commonDomains.includes(domain)) {
      return { isValid: false, message: ` ` }
  }

  return { isValid: true, message: "" }
}

// Password validation
export const validatePassword = (password: string): { isValid: boolean; message: string } => {
  if (!password.trim()) {
    return { isValid: false, message: "Password is required" }
  }

  if (password.length < 8) {
    return { isValid: false, message: "Password must be at least 8 characters long" }
  }

  if (password.length > 40) {
    return { isValid: false, message: "Password must be less than 40 characters" }
  }

  // Check for common weak passwords
  const commonPasswords = ['password', '12345678', 'qwerty123', 'abc12345', 'password123']
  if (commonPasswords.includes(password.toLowerCase())) {
    return { isValid: false, message: "This password is too common. Please choose a stronger password" }
  }

  // Check for at least one letter and one number
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /\d/.test(password)
  
  if (!hasLetter || !hasNumber) {
    return { isValid: false, message: "Password must contain at least one letter and one number" }
  }

  // Check for consecutive characters (optional - can be strict)
  const hasConsecutive = /(.)\1{2,}/.test(password)
  if (hasConsecutive) {
    return { isValid: false, message: "Password cannot contain more than 2 consecutive identical characters" }
  }

  return { isValid: true, message: "" }
}

// Confirm password validation
export const validateConfirmPassword = (password: string, confirmPassword: string): { isValid: boolean; message: string } => {
  if (!confirmPassword.trim()) {
    return { isValid: false, message: "Please confirm your password" }
  }

  if (password !== confirmPassword) {
    return { isValid: false, message: "Passwords do not match" }
  }

  return { isValid: true, message: "" }
}

// Real-time validation with debouncing
import { useState } from 'react'

export const useValidation = () => {
  const [emailState, setEmailState] = useState({ isValid: true, message: "" })
  const [passwordState, setPasswordState] = useState({ isValid: true, message: "" })
  const [confirmPasswordState, setConfirmPasswordState] = useState({ isValid: true, message: "" })

  const validateEmailField = (email: string) => {
    const result = validateEmail(email)
    setEmailState(result)
    return result
  }

  const validatePasswordField = (password: string) => {
    const result = validatePassword(password)
    setPasswordState(result)
    return result
  }

  const validateConfirmPasswordField = (password: string, confirmPassword: string) => {
    const result = validateConfirmPassword(password, confirmPassword)
    setConfirmPasswordState(result)
    return result
  }

  return {
    emailState,
    passwordState,
    confirmPasswordState,
    validateEmailField,
    validatePasswordField,
    validateConfirmPasswordField
  }
}
