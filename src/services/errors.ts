export type ServiceErrorCode =
  | 'NOT_FOUND'
  | 'FORBIDDEN'
  | 'UNAUTHORIZED'
  | 'CONFLICT'
  | 'VALIDATION'
  | 'EXPIRED'

export class ServiceError extends Error {
  readonly code: ServiceErrorCode

  constructor(code: ServiceErrorCode, message: string) {
    super(message)
    this.name = 'ServiceError'
    this.code = code
  }
}

export function isServiceError(error: unknown): error is ServiceError {
  return error instanceof ServiceError
}

export function errorMessage(error: unknown, fallback = 'Bir şeyler ters gitti. Tekrar dene.'): string {
  if (isServiceError(error)) return error.message
  if (error instanceof Error && error.message) return error.message
  return fallback
}
