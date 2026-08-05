export interface CameraData {
  total: number
  rows: CameraDataRow[]
}

export interface CameraDataRow {
  room_id: number
  building_name: string
  room_name?: string
  camera_name: string
  status: number
  id: number
  ip: string
  building_id: number
  floor_name: string
}

export interface SearchCameraListParams {
  key?: string
  status?: number
  pageNum?: number
  pageSize?: number
}

export enum CameraStatus {
  abnormal = 0,
  normal = 1,
  unbound = 2,
}

export enum CameraTextColor {
  abnormal = 'red',
  normal = 'green',
  unbound = 'black',
}
