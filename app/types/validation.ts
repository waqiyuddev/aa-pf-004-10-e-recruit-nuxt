// Validation related types

export interface ValidationResult {
  valid: boolean
  message?: string
}

export interface FormErrors {
  [key: string]: string | undefined
}

export type ValidatorFunction = (value: string) => ValidationResult
