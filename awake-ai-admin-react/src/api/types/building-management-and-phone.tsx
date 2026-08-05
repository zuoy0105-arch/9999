export interface ManagementAndPhoneData {
  manager_phone: ManagerPhone
  building_phone: string
}

export type ManagerPhone = Record<string, string>
