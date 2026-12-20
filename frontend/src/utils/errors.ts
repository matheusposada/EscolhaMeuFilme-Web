const HTTP_NOT_FOUND = 404

export class HttpError extends Error {
  readonly status: number

  constructor(url: string, status: number) {
    super(`A requisição para ${url} falhou com status ${status}.`)
    this.name = 'HttpError'
    this.status = status
  }
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof HttpError && error.status === HTTP_NOT_FOUND
}
