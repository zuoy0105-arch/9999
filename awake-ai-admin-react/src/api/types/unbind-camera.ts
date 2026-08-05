export interface UnbindCameraData {
  total: number
  rows: UnbindCameraDataRow[]
}

export interface UnbindCameraDataRow {
  createBy: string
  createTime: string | number
  updateBy: string
  updateTime: string | number
  remark: string | number
  id: number
  roomId: string | number
  name?: string
  ip?: string
  status: number
}
