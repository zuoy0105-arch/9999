export interface RiskInfoData {
  total: number
  rows: RiskInfoRow[]
}

export interface RiskInfoRow {
  room_id: number
  // dict_type: string
  riskLevel: string
  room_name: string
  nick_name: string
}
