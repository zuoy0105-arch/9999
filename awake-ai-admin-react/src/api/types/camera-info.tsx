export interface CameraInfo {
  createBy?: string
  createTime?: string
  id?: number
  ip?: string
  name?: string
  params?: Params
  remark?: string
  buildingId?: number
  floorId?: number
  roomId?: number
  status?: number
  updateBy?: string
  updateTime?: string
}

export interface Params {}

export interface Camera {
  createBy: string
  createTime?: string | null
  id: number
  ip: string
  name: string
  remark: string | null
  roomId: number
  status: number
  updateBy: string | null
  updateTime: string | null
}
