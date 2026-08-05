export interface RoomAndUserInfoData {
  userInfo: UserInfo
  roomInfo: RoomInfo
}

export interface UserInfo {
  createBy: string
  createTime: string
  updateBy: any
  updateTime: any
  remark: string
  userId: number
  deptId: number
  userName: string
  nickName: string
  email: string
  phonenumber: string
  contactPhonenumber: any
  contactName: any
  address: any
  idCard: any
  sex: string
  age: number
  avatar: string
  password: string
  status: string
  delFlag: string
  loginIp: string
  loginDate: string
  dept: Dept
  roles: Role[]
  roleIds: any
  postIds: any
  roleId: any
  buildingId: any
  admin: boolean
}

export interface Dept {
  createBy: any
  createTime: any
  updateBy: any
  updateTime: any
  remark: any
  deptId: number
  parentId: number
  ancestors: string
  deptName: string
  orderNum: number
  leader: string
  phone: any
  email: any
  status: string
  delFlag: any
  parentName: any
  children: any[]
}

export interface Role {
  createBy: any
  createTime: any
  updateBy: any
  updateTime: any
  remark: any
  roleId: number
  roleName: string
  roleKey: string
  roleSort: number
  dataScope: string
  menuCheckStrictly: boolean
  deptCheckStrictly: boolean
  status: string
  delFlag: any
  flag: boolean
  menuIds: any
  deptIds: any
  permissions: any
  admin: boolean
}

export interface RoomInfo {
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
  status: any
}
