import { useQuery } from '@tanstack/react-query'
import { api } from '../api/api.ts'
import { queryClient } from '../api/queryClient.ts'
import type { Company } from '../api/types.ts'
import { lastPlace, session, useSession, type Session } from './session.ts'

/** Для экранов за проверкой входа: сессия там есть всегда */
export function useActiveSession(): Session {
  const current = useSession()
  if (!current) throw new Error('Экран открыт без сессии')
  return current
}

export function useMe() {
  const { token, userId } = useActiveSession()
  return useQuery({ queryKey: [userId, 'me'], queryFn: () => api.me(token), staleTime: Infinity })
}

export function useWorkplaces() {
  const { token, userId } = useActiveSession()
  return useQuery({
    queryKey: [userId, 'workplaces'],
    queryFn: () => api.myCompanies(token),
    refetchInterval: 60_000,
  })
}

export async function login(phone: string, password: string) {
  const { access_token } = await api.login(phone, password)
  session.set({ token: access_token, chosen: false })
}

export async function switchPlace(place: Company) {
  const current = session.get()
  if (!current) return
  const { access_token } = await api.switchCompany(current.token, place.company_id)
  lastPlace.set(place.company_id)
  session.set({ token: access_token, chosen: true })
}

// Компьютер может быть общим: следующий человек не должен увидеть чужие данные
session.subscribe(() => {
  if (!session.get()) queryClient.clear()
})
