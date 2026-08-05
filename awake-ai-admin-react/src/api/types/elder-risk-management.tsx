export interface ElderRiskManagementData {
  total: number
  rows: ElderRiskManagementDataRow[]
}

export interface ElderRiskManagementDataRow {
  room_id: number
  floor_name: string
  room_name: string
  building_id: number
  building_name: string
  user_id: number
  user_name: string
  nick_name: string
  final_risk_type: string
  floor_id: number
}
