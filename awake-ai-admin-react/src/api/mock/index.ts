import { AxiosHeaders, AxiosResponse } from 'axios'
import { API } from '../index.ts'
import { BaseResponse } from '../types/base.ts'
import { RouteData } from '../types/routes.ts'
import { delay } from '../../utils'
import { ActionUserTempData } from '../types/action-user-temp.ts'
import { FinalRiskType } from '../types/elder-risk.ts'
import { User } from '../types/user.tsx'

function createResponse<T>(status: number, data: T): AxiosResponse<T> {
  return {
    config: {
      headers: new AxiosHeaders(),
    },
    headers: {},
    statusText: '',
    status,
    data,
  }
}

export class APIMock extends API {
  constructor(options?: { jwt?: string }) {
    super(options)
  }

  async getRouters() {
    await delay(300)
    return createResponse<BaseResponse<RouteData[]>>(200, {
      msg: '操作成功',
      code: 200,
      data: [
        {
          name: '主页',
          path: '/homepage',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '主页',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '工作台',
              path: 'index',
              hidden: false,
              component: 'homepage/workspace',
              meta: {
                title: '工作台',
                icon: 'user',
                noCache: false,
              },
            },
            {
              name: '长辈管理',
              path: 'seniorManagement',
              hidden: false,
              component: 'homepage/elderManagement',
              meta: {
                title: '长辈管理',
                icon: 'user',
                noCache: false,
              },
            },
            {
              name: '楼管管理',
              path: 'buildingManagement',
              hidden: false,
              component: 'homepage/buildingManagement',
              meta: {
                title: '楼管管理',
                icon: 'user',
                noCache: false,
              },
            },
            {
              name: '用户管理',
              path: 'userList',
              hidden: false,
              component: 'homepage/userManagement',
              meta: {
                title: '用户管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '楼栋管理系统',
          path: '/buildingManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '楼栋管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '楼栋管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '楼栋管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '风险管理系统',
          path: '/riskManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '风险管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '风险管理',
              path: 'index',
              hidden: false,
              component: 'risk/index',
              meta: {
                title: '风险管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '摄像头管理系统',
          path: '/cameraManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '摄像头管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '摄像头管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '摄像头管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },
      ],
    })
  }

  async getElderActionByUser(user: User) {
    await delay(300)
    const { id } = { ...user }
    return createResponse<BaseResponse<ActionUserTempData>>(200, {
      msg: '操作成功',
      code: 200,
      data: {
        total: 12,
        rows: [
          {
            id: id ? id : 1,
            activityName: '头疼',
            activityPosition: '客厅',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.High,
          },
          {
            id: id ? id : 2,
            activityName: '夜间离床',
            activityPosition: '房间',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.RiskMid,
          },
          {
            id: id ? id : 3,
            activityName: '头疼',
            activityPosition: '客厅',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.High,
          },
          {
            id: id ? id : 4,
            activityName: '夜间离床',
            activityPosition: '房间',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.RiskMid,
          },
          {
            id: id ? id : 5,
            activityName: '头疼',
            activityPosition: '客厅',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.High,
          },
          {
            id: id ? id : 6,
            activityName: '夜间离床',
            activityPosition: '房间',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.RiskMid,
          },
          {
            id: id ? id : 7,
            activityName: '头疼',
            activityPosition: '客厅',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.High,
          },
          {
            id: id ? id : 8,
            activityName: '夜间离床',
            activityPosition: '房间',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.RiskMid,
          },
          {
            id: id ? id : 9,
            activityName: '头疼',
            activityPosition: '客厅',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.High,
          },
          {
            id: id ? id : 10,
            activityName: '夜间离床',
            activityPosition: '房间',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.RiskMid,
          },
          {
            id: id ? id : 11,
            activityName: '头疼',
            activityPosition: '客厅',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.High,
          },
          {
            id: id ? id : 12,
            activityName: '夜间离床',
            activityPosition: '房间',
            beginTime: '2023年8月12日星期四 23:22:22',
            endTime: '2023年8月12日星期四 23:22:22',
            riskType: FinalRiskType.RiskMid,
          },
        ],
      },
    })
  }

  async getUserList() {
    await delay(300)
    return createResponse(200, {
      msg: '操作成功',
      code: 200,
      data: {
        total: 3,
        rows: [
          {
            id: 1,
            userName: '张三',
            userRole: '中控',
          },
          {
            id: 2,
            userName: '李四',
            userRole: '楼管',
          },
          {
            id: 3,
            userName: '王五',
            userRole: '社区长',
          },
          {
            id: 4,
            userName: '张三',
            userRole: '中控',
          },
          {
            id: 5,
            userName: '李四',
            userRole: '楼管',
          },
          {
            id: 6,
            userName: '王五',
            userRole: '社区长',
          },
          {
            id: 7,
            userName: '张三',
            userRole: '中控',
          },
          {
            id: 8,
            userName: '李四',
            userRole: '楼管',
          },
          {
            id: 9,
            userName: '王五',
            userRole: '社区长',
          },
          {
            id: 10,
            userName: '张三',
            userRole: '中控',
          },
          {
            id: 11,
            userName: '李四',
            userRole: '楼管',
          },
          {
            id: 12,
            userName: '王五',
            userRole: '社区长',
          },
        ],
      },
    })
  }
  async getBuildingAdminList() {
    await delay(300)
    return createResponse(200, {
      msg: '操作成功',
      code: 200,
      data: {
        total: 3,
        rows: [
          {
            id: 1,
            adminName: '张三',
            managePosition: '22栋',
          },
          {
            id: 2,
            adminName: '李四',
            managePosition: '21栋',
          },
          {
            id: 3,
            adminName: '王五',
            managePosition: '23栋',
          },
          {
            id: 4,
            adminName: '张三',
            managePosition: '22栋',
          },
          {
            id: 5,
            adminName: '李四',
            managePosition: '21栋',
          },
          {
            id: 6,
            adminName: '王五',
            managePosition: '23栋',
          },
          {
            id: 7,
            adminName: '张三',
            managePosition: '22栋',
          },
          {
            id: 8,
            adminName: '李四',
            managePosition: '21栋',
          },
          {
            id: 9,
            adminName: '王五',
            managePosition: '23栋',
          },
          {
            id: 10,
            adminName: '张三',
            managePosition: '22栋',
          },
          {
            id: 11,
            adminName: '李四',
            managePosition: '21栋',
          },
          {
            id: 12,
            adminName: '王五',
            managePosition: '23栋',
          },
        ],
      },
    })
  }

  // async getBuildingList() {
  //   await delay(300)
  //   return createResponse<BaseResponse<BuildingData>>(200, {
  //     msg: '操作成功',
  //     code: 200,
  //     data: {
  //       total: 3,
  //       rows: [
  //         {
  //           id: 1,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '张三',
  //         },
  //         {
  //           id: 2,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '李四',
  //         },
  //         {
  //           id: 3,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '王五',
  //         },
  //         {
  //           id: 4,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '张三',
  //         },
  //         {
  //           id: 5,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '李四',
  //         },
  //         {
  //           id: 6,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '王五',
  //         },
  //         {
  //           id: 7,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '张三',
  //         },
  //         {
  //           id: 8,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '李四',
  //         },
  //         {
  //           id: 9,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '王五',
  //         },
  //         {
  //           id: 10,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '张三',
  //         },
  //         {
  //           id: 11,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '李四',
  //         },
  //         {
  //           id: 12,
  //           name: '22栋',
  //           floorCount: 3,
  //           roomCount: 15,
  //           buildingPhone: '158888888',
  //           buildingAdmin: '王五',
  //         },
  //       ],
  //     },
  //   })
  // }

  async getRiskList() {
    await delay(300)
    return createResponse(200, {
      msg: '操作成功',
      code: 200,
      data: {
        total: 11,
        rows: [
          {
            id: 1,
            name: '周国华',
            adminName: '张三',
            cameraStatus: '正常',
            position: '客厅',
            riskType: FinalRiskType.High,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈摔倒',
            result: 1,
          },
          {
            id: 2,
            name: '李绍红',
            adminName: '李四',
            cameraStatus: '正常',
            position: '房间',
            riskType: FinalRiskType.RiskMid,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈离开床',
            result: 0,
          },
          {
            id: 3,
            name: '周国华',
            adminName: '张三',
            cameraStatus: '正常',
            position: '客厅',
            riskType: FinalRiskType.High,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈摔倒',
            result: 1,
          },
          {
            id: 4,
            name: '李绍红',
            adminName: '李四',
            cameraStatus: '正常',
            position: '房间',
            riskType: FinalRiskType.RiskMid,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈离开床',
            result: 0,
          },
          {
            id: 5,
            name: '周国华',
            adminName: '张三',
            cameraStatus: '正常',
            position: '客厅',
            riskType: FinalRiskType.High,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈摔倒',
            result: 1,
          },
          {
            id: 6,
            name: '李绍红',
            adminName: '李四',
            cameraStatus: '正常',
            position: '房间',
            riskType: FinalRiskType.RiskMid,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈离开床',
            result: 0,
          },
          {
            id: 7,
            name: '周国华',
            adminName: '张三',
            cameraStatus: '正常',
            position: '客厅',
            riskType: FinalRiskType.High,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈摔倒',
            result: 1,
          },
          {
            id: 8,
            name: '李绍红',
            adminName: '李四',
            cameraStatus: '正常',
            position: '房间',
            riskType: FinalRiskType.RiskMid,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈离开床',
            result: 0,
          },
          {
            id: 9,
            name: '周国华',
            adminName: '张三',
            cameraStatus: '正常',
            position: '客厅',
            riskType: FinalRiskType.High,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈摔倒',
            result: 1,
          },
          {
            id: 10,
            name: '李绍红',
            adminName: '李四',
            cameraStatus: '正常',
            position: '房间',
            riskType: FinalRiskType.RiskMid,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈离开床',
            result: 0,
          },
          {
            id: 11,
            name: '李绍红',
            adminName: '李四',
            cameraStatus: '正常',
            position: '房间',
            riskType: FinalRiskType.RiskMid,
            alarmTime: '2023-12-12 12:22:11',
            alarmContent: '监测到长辈离开床',
            result: 0,
          },
        ],
      },
    })
  }

  // async getCameraList() {
  //   await delay(300)
  //   return createResponse<BaseResponse<CameraData>>(200, {
  //     msg: '操作成功',
  //     code: 200,
  //     data: {
  //       total: 12,
  //       rows: [
  //         {
  //           id: 1,
  //           cameraName: '房间摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 2,
  //           cameraName: '客厅摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 3,
  //           cameraName: '门口摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 1,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 4,
  //           cameraName: '房间摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 5,
  //           cameraName: '客厅摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 6,
  //           cameraName: '门口摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 1,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 7,
  //           cameraName: '房间摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 8,
  //           cameraName: '客厅摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 9,
  //           cameraName: '门口摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 1,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 10,
  //           cameraName: '房间摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 11,
  //           cameraName: '客厅摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 0,
  //           buildingName: '22栋',
  //         },
  //         {
  //           id: 12,
  //           cameraName: '门口摄像头',
  //           cameraIp: '127.0.0.1',
  //           status: 1,
  //           buildingName: '22栋',
  //         },
  //       ],
  //     },
  //   })
  // }

  async getControlRouters() {
    await delay(300)
    return createResponse<BaseResponse<RouteData[]>>(200, {
      msg: '操作成功',
      code: 200,
      data: [
        {
          name: '主页',
          path: '/homepage',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '主页',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '工作台',
              path: 'index',
              hidden: false,
              component: 'homepage/workspace',
              meta: {
                title: '工作台',
                icon: 'user',
                noCache: false,
              },
            },
            {
              name: '长辈管理',
              path: 'seniorManagement',
              hidden: false,
              component: 'homepage/elderManagement',
              meta: {
                title: '长辈管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '楼栋管理系统',
          path: '/buildingManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '楼栋管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '楼栋管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '楼栋管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '风险管理系统',
          path: '/riskManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '风险管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '风险管理',
              path: 'index',
              hidden: false,
              component: 'risk/index',
              meta: {
                title: '风险管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '摄像头管理系统',
          path: '/cameraManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '摄像头管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '摄像头管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '摄像头管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },
      ],
    })
  }

  async getCommunityRouters() {
    await delay(300)
    return createResponse<BaseResponse<RouteData[]>>(200, {
      msg: '操作成功',
      code: 200,
      data: [
        {
          name: '主页',
          path: '/homepage',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '主页',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '工作台',
              path: 'index',
              hidden: false,
              component: 'homepage/workspace',
              meta: {
                title: '工作台',
                icon: 'user',
                noCache: false,
              },
            },
            {
              name: '长辈管理',
              path: 'seniorManagement',
              hidden: false,
              component: 'homepage/elderManagement',
              meta: {
                title: '长辈管理',
                icon: 'user',
                noCache: false,
              },
            },
            {
              name: '楼管管理',
              path: 'buildingManagement',
              hidden: false,
              component: 'homepage/buildingManagement',
              meta: {
                title: '楼管管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '楼栋管理系统',
          path: '/buildingManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '楼栋管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '楼栋管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '楼栋管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '风险管理系统',
          path: '/riskManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '风险管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '风险管理',
              path: 'index',
              hidden: false,
              component: 'risk/index',
              meta: {
                title: '风险管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '摄像头管理系统',
          path: '/cameraManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '摄像头管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '摄像头管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '摄像头管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },
      ],
    })
  }

  async getSystemRouters() {
    await delay(300)
    return createResponse<BaseResponse<RouteData[]>>(200, {
      msg: '操作成功',
      code: 200,
      data: [
        {
          name: '主页',
          path: '/homepage',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '主页',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '用户管理',
              path: 'userList',
              hidden: false,
              component: 'homepage/userManagement',
              meta: {
                title: '用户管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },

        {
          name: '摄像头管理系统',
          path: '/cameraManagement',
          hidden: false,
          redirect: 'noRedirect',
          component: 'Layout',
          alwaysShow: true,
          meta: {
            title: '摄像头管理系统',
            icon: 'system',
            noCache: false,
          },
          children: [
            {
              name: '摄像头管理',
              path: 'index',
              hidden: false,
              component: 'camera/index',
              meta: {
                title: '摄像头管理',
                icon: 'user',
                noCache: false,
              },
            },
          ],
        },
      ],
    })
  }
}
