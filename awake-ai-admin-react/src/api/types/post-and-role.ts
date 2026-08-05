export interface PostAndRole {
  msg: string
  code: number
  posts: Posts[]
  roles: Roles[]
}

export interface Posts {
  createBy: string
  createTime: string
  flag: boolean
  postCode: string
  postId: number
  postName: string
  postSort: number
  remark: string
  status: string
  updateBy: string
  updateTime: string
}

export interface Roles {
  admin?: boolean
  createBy?: string
  createTime?: string
  dataScope?: string
  delFlag?: string
  deptCheckStrictly?: boolean
  deptIds?: null
  flag?: boolean
  menuCheckStrictly?: boolean
  menuIds?: null
  permissions?: null
  remark?: string
  roleId?: number
  roleKey?: string
  roleName?: string
  roleSort?: number
  status?: string
  updateBy?: string
  updateTime?: string
}
