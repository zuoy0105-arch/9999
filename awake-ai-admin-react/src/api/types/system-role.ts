export interface SystemRoleData {
  total: number
  rows: Row[]
}
export interface Row {
  createBy: string
  createTime: string
  updateBy: string
  updateTime: string
  remark?: string
  roleId: number
  roleName: string
  roleKey: string
  roleSort: number
  dataScope: string
  menuCheckStrictly: boolean
  deptCheckStrictly: boolean
  status: string
  delFlag: string
  flag: boolean
  menuIds: null
  deptIds: null
  permissions: null
  admin: boolean
}
