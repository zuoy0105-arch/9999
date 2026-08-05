import { FinalRiskType } from './elder-risk.ts'

export interface Alarm {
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

export interface RiskProcessingLogsParams {
  endTime?: string
  key?: string
  riskLevel?: FinalRiskType
  startTime?: string
  status?: number
  userId: number
}
