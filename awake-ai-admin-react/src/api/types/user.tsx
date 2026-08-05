export interface User {
  act?: string
  createBy?: string
  createTime?: Date
  id?: number
  params?: { [key: string]: any }
  pictures?: string
  remark?: string
  status?: number
  updateBy?: string
  updateTime?: Date
  userId?: number
  videoId?: number
  [property: string]: any
}
