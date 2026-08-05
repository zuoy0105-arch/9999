export interface RoomInfoData {
  createBy: string
  createTime: any
  updateBy: string
  updateTime: any
  remark: any
  id: number
  userId: number
  name: string
  del: any
  camera: Camera
}

export interface Camera {
  createBy: string
  createTime: any
  updateBy: string
  updateTime: any
  remark: any
  id: number
  roomId: number
  name: string
  ip: any
  status: number
}
