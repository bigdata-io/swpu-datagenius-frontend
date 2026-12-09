import type { AuthErrorCode, AuthSession } from '@swpu/types'
import { siteConfig } from '@/config/site'

/**
 * 认证接口契约。
 * 后端采用 REST + /api/v1 前缀；这里只定义请求与响应形状，不含任何 mock。
 * VITE_API_BASE_URL 为空时直接拒绝请求，由界面展示「服务尚未开放」。
 */

const API_PREFIX = '/api/v1'

const ERROR_CODES: AuthErrorCode[] = [
  'emailRequired',
  'emailInvalid',
  'codeRequired',
  'codeInvalid',
  'sendFailed',
  'verifyFailed',
  'serviceUnavailable',
]

export class AuthApiError extends Error {
  constructor(
    readonly code: AuthErrorCode,
    message = code,
  ) {
    super(message)
    this.name = 'AuthApiError'
  }
}

function endpoint(path: string): string {
  const base = siteConfig.apiBaseUrl
  if (!base) throw new AuthApiError('serviceUnavailable')
  return `${base.replace(/\/$/, '')}${API_PREFIX}${path}`
}

function isAuthErrorCode(value: unknown): value is AuthErrorCode {
  return typeof value === 'string' && ERROR_CODES.includes(value as AuthErrorCode)
}

function fallbackCode(status: number, endpointKind: 'code' | 'verify'): AuthErrorCode {
  if (status === 401 || status === 403) return 'codeInvalid'
  if (status === 429) return endpointKind === 'code' ? 'sendFailed' : 'verifyFailed'
  return endpointKind === 'code' ? 'sendFailed' : 'verifyFailed'
}

async function post<T>(path: string, body: unknown, kind: 'code' | 'verify'): Promise<T> {
  // endpoint 在 try 外调用：未配置 API 时抛出的 serviceUnavailable 不能被网络异常 catch 吞掉
  const url = endpoint(path)
  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'omit',
    })
  } catch {
    throw new AuthApiError(kind === 'code' ? 'sendFailed' : 'verifyFailed')
  }

  if (!response.ok) {
    let code: AuthErrorCode | undefined
    try {
      const payload: unknown = await response.json()
      if (payload && typeof payload === 'object') {
        const candidate = (payload as { code?: unknown }).code
        if (isAuthErrorCode(candidate)) code = candidate
      }
    } catch {
      // 响应不是 JSON 时按状态码兜底
    }
    throw new AuthApiError(code ?? fallbackCode(response.status, kind))
  }

  try {
    return (await response.json()) as T
  } catch {
    throw new AuthApiError(kind === 'code' ? 'sendFailed' : 'verifyFailed')
  }
}

/** 发送邮箱验证码：POST /api/v1/auth/email/code */
export function sendEmailCode(email: string): Promise<{ sent: true }> {
  return post('/auth/email/code', { email }, 'code')
}

/** 校验验证码并换取会话：POST /api/v1/auth/email/verify */
export function verifyEmailCode(email: string, code: string): Promise<AuthSession> {
  return post('/auth/email/verify', { email, code }, 'verify')
}
