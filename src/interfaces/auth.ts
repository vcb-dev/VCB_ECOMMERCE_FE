export interface LoginRequest {
  email: string
  password: string
}

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: string
  permissions: string[]
}

export interface LoginResponse {
  user: AuthUser
}
