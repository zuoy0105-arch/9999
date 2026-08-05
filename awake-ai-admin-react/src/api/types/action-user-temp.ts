import { FinalRiskType } from './elder-risk.ts'

export interface ActionUserTempData {
  total: number
  rows: ActionUserTempRow[]
}

export interface ActionUserTempRow {
  id: number
  activityName: string
  activityPosition: string
  beginTime: string
  endTime: string
  riskType: FinalRiskType
}
