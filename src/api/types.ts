export type Role = 'MAID' | 'ADMIN'

export interface Company {
  company_id: string
  company_name: string
}

export interface Me {
  user_id: string
  phone: string
  first_name: string | null
  last_name: string | null
}

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'REWORK' | 'COMPLETED' | 'APPROVED' | 'CANCELLED'

export interface ChecklistItem {
  /** null, пока уборка не начата */
  result_id: string | null
  text: string
  require_photo: boolean
  is_done: boolean
  photo_url: string | null
  /** Текст причины, каким он был при выборе */
  skip_reason: string | null
  skip_reason_id: string | null
  /** Админ вернул этот пункт при последней проверке */
  needs_rework: boolean
}

export interface ChecklistGroup {
  room_name: string | null
  room_type: string | null
  items: ChecklistItem[]
}
