export interface RoomsInfo {
  createBy?: string
  createTime?: string
  del?: boolean
  id: number
  name?: string
  params?: Params
  remark?: string
  rooms?: Room[]
  updateBy?: string
  updateTime?: string
}

export interface Params {}

export interface Room {
  camera: Camera
  createBy: string
  createTime: string
  del: boolean
  id: number
  name: string
  params: Params3
  remark: string
  updateBy: string
  updateTime: string
  userId: number
}

export interface Camera {
  createBy: string
  createTime: string
  id: number
  ip: string
  name: string
  params: Params2
  remark: string
  roomId: number
  status: number
  updateBy: string
  updateTime: string
}

export interface Params2 {}

export interface Params3 {}

export interface BindElderAndRoomParams {
  userId?: number
  id?: number
  checkOut?: boolean //true长辈退房
  buildingId?: null //null解绑楼栋
}
