import { request } from './client.ts'
import type { Company, Me } from './types.ts'

interface TokenResponse {
  access_token: string
}

export interface RegisterInput {
  first_name: string
  last_name: string
  phone: string
  password: string
  email?: string
}

export const api = {
  register: (input: RegisterInput) => request<unknown>('POST', '/auth/register', { body: input }),
  // Этот вход пускает любого пользователя, даже без отеля. Отель выбирается потом через switchCompany
  login: (phone: string, password: string) =>
    request<TokenResponse>('POST', '/auth/maid/login', { body: { phone, password } }),
  me: (token: string) => request<Me>('GET', '/auth/me', { token }),
  myCompanies: (token: string) => request<Company[]>('GET', '/auth/admin/my-companies', { token }),
  switchCompany: (token: string, company_id: string) =>
    request<TokenResponse>('POST', '/auth/admin/switch-company', { token, body: { company_id } }),
}
