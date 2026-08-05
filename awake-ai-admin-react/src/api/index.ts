import axios, { AxiosInstance } from 'axios'
import { BaseResponse } from './types/base.ts'
import { RouteData } from './types/routes.ts'
import { UserInfo } from './types/user-info.ts'
import {
  SearchUserParams,
  SystemUserData,
  SystemUserParams,
} from './types/system-user.ts'
import { SystemRoleData } from './types/system-role.ts'
import { PostAndRole } from './types/post-and-role.ts'
import { CameraData, SearchCameraListParams } from './types/camera.ts'
import { User } from './types/user.tsx'
import { ElderRiskVague } from './types/elder-risk-vague.tsx'
import { Alarm, RiskProcessingLogsParams } from './types/alarm.tsx'
import {
  ElderByRiskListData,
  RiskStatisticData,
  SearchElderByRiskBody,
  SearchRiskTypeParams,
} from './types/elder-risk.ts'
import { RiskInfoData } from './types/risk-info.tsx'
import { ElderRiskManagementData } from './types/elder-risk-management.tsx'
import { ManagementAndPhoneData } from './types/building-management-and-phone.tsx'
import { BuildingData, SearchBuildingParams } from './types/building.tsx'
import { ManagementInfo } from './types/management-info.tsx'
import { RoomInfoData } from './types/room-info.tsx'
import { RoomAndUserInfoData } from './types/room-and-user-info.tsx'
import { BuildingRoomCameraInfo } from './types/room-camera.tsx'
import { FloorsInfo } from './types/floors-info.tsx'
import { BindElderAndRoomParams } from './types/rooms-info.tsx'
import { CameraInfo } from './types/camera-info.tsx'
import { roomCameraData } from './types/camera-room-id.tsx'
import { SystemUserInfo, SystemUserInfoData } from './types/system-user-info.ts'
import { BuildingInfoData } from './types/building-info.ts'
import { UnbindCameraData } from './types/unbind-camera.ts'
import { LoginParams } from '../hooks/useLogin.ts'

export class APIError extends Error {
  readonly code: number
  constructor(message: string, code: number) {
    super(message)
    this.code = code
  }
}

export class API {
  axios: AxiosInstance

  constructor(options?: { jwt?: string }) {
    this.axios = axios.create({
      headers: {
        Authorization: options?.jwt ? `Bearer ${options.jwt}` : undefined,
      },
      baseURL: '/dev-api',
    })

    this.axios.interceptors.response.use(
      (response) => {
        const { code, msg } = response.data
        if (code != 200) {
          throw new APIError(msg, code)
        }
        return response
      },
      (error) => {
        console.error('Response Error Interceptor:', error)
        return Promise.reject(error)
      },
    )
  }

  login(loginPrams: LoginParams) {
    const clientType = 'web'
    return this.axios.post<BaseResponse<string>>(
      '/login',
      {
        ...loginPrams,
        clientType,
      },
      {
        headers: {
          isToken: false,
          repeatSubmit: false,
        },
      },
    )
  }

  getRouters() {
    return this.axios.get<BaseResponse<RouteData[]>>('/getRouters')
  }

  getInfo() {
    return this.axios.get<BaseResponse<UserInfo>>('/getInfo')
  }

  getSystemUserList(params?: SearchUserParams) {
    return this.axios.get<BaseResponse<SystemUserData>>(`/system/user/list`, {
      params,
    })
  }
  getSystemUserList_(params?: SearchUserParams) {
    return this.axios.get<BaseResponse<SystemUserData>>(
      `/system/user/listFuzzy`,
      {
        params,
      },
    )
  }

  getSystemUserInfoById(userId: number | string) {
    return this.axios.get<SystemUserInfo>(`/system/user/${userId}`)
  }

  getSystemUser() {
    return this.axios.get<PostAndRole>(`/system/user`)
  }

  createSystemUser(data: SystemUserParams) {
    return this.axios.post<BaseResponse<null>>(`/system/user`, data)
  }

  deleteSystemUser(id: number) {
    return this.axios.delete(`/system/user/${id}`)
  }

  updateSystemUser(data: SystemUserParams) {
    return this.axios.put<BaseResponse<SystemUserData>>(`/system/user`, data)
  }

  getSystemUserById(id: string | number) {
    return this.axios.get<BaseResponse<SystemUserInfoData>>(
      `/system/user/${id}`,
    )
  }

  getSystemRoleList(params: { roleName: string }) {
    return this.axios.get<BaseResponse<SystemRoleData>>(`/system/role/list`, {
      params,
    })
  }

  getRiskStatistic() {
    return this.axios.get<BaseResponse<RiskStatisticData>>(
      `/biz/action/risk/statistic`,
    )
  }

  searchElderByRisk(body?: SearchElderByRiskBody) {
    return this.axios.post<BaseResponse<ElderByRiskListData>>(
      `biz/action/risk/user`,
      body,
    )
  }

  getElderByRisk(params?: SearchRiskTypeParams) {
    return this.axios.get<BaseResponse<ElderByRiskListData>>(
      `/biz/action/risk/${params?.riskType}`,
      {
        params,
      },
    )
  }

  getRiskByFloorId(floorId: number) {
    return this.axios.get<BaseResponse<RiskInfoData>>(
      `/biz/action/risk/room/${floorId}`,
    )
  }
  // 查询当前楼管的楼层风险信息
  getFloorRisk() {
    return this.axios.get(`/biz/action/risk/floor`)
  }

  getElderActionByUser(user: User) {
    return this.axios.post(`/biz/action/user`, user)
  }

  getElderRisk(elderRiskVague: ElderRiskVague) {
    return this.axios.post<BaseResponse<ElderRiskManagementData>>(
      `/biz/action/risk/user`,
      elderRiskVague,
    )
  }
  // 报警处理
  handleAlarm(alarm: Alarm) {
    return this.axios.post(`/biz/action/risk/deal`, alarm)
  }
  // 风险处理日志
  getRiskProcessingLogs(params: RiskProcessingLogsParams) {
    return this.axios.post(`/biz/action/risk/deal/list`, params)
  }

  getManagementByBuildingId(buildingId: number | string) {
    return this.axios.get<BaseResponse<ManagementAndPhoneData>>(
      `/biz/building/phone/${buildingId}`,
    )
  }
  getBuildingList(params?: SearchBuildingParams) {
    return this.axios.get<BaseResponse<BuildingData>>(
      `/biz/building/statistic`,
      {
        params,
      },
    )
  }
  searchBuildingList(params?: SearchBuildingParams) {
    return this.axios.get<BaseResponse<BuildingData>>(
      `/biz/building/listRoomFuzzy`,
      {
        params,
      },
    )
  }
  getManagementByRoomId(roomId: number) {
    return this.axios.get<BaseResponse<ManagementInfo>>(
      `/biz/building/user/manager/${roomId}`,
    )
  }
  getRoomInfoByUser() {
    return this.axios.get<BaseResponse<RoomInfoData>>(`/biz/building/user/room`)
  }
  getRoomAndUserByRoomId(roomId: number) {
    return this.axios.get<BaseResponse<RoomAndUserInfoData>>(
      `/biz/building/user/room/${roomId}`,
    )
  }

  saveBuilding(data: BuildingRoomCameraInfo) {
    return this.axios.post<BaseResponse<number>>(`/biz/building/save/all`, data)
  }

  updateBuilding(data: BuildingRoomCameraInfo) {
    return this.axios.post<BaseResponse<boolean>>(
      `/biz/building/update/building`,
      data,
    )
  }

  updateFloors(data: FloorsInfo) {
    return this.axios.post<BaseResponse<boolean>>(
      `/biz/building/update/floor`,
      data,
    )
  }

  updateRooms(data: BindElderAndRoomParams) {
    return this.axios.post<BaseResponse<boolean>>(
      `/biz/building/update/room`,
      data,
    )
  }

  addCamera(data: CameraInfo) {
    return this.axios.post<BaseResponse<boolean>>(`/biz/camera/add`, data)
  }

  updateCamera(data: CameraInfo) {
    return this.axios.post<BaseResponse<boolean>>(`/biz/camera/update`, data)
  }

  deleteCamera(id: number) {
    return this.axios.get<BaseResponse<boolean>>(`/biz/camera/remove`, {
      params: { id },
    })
  }

  getCameraList(params?: SearchCameraListParams) {
    return this.axios.get<BaseResponse<CameraData>>(`/biz/camera/list`, {
      params,
    })
  }

  getUnbindCameraList(params?: SearchCameraListParams) {
    return this.axios.get<BaseResponse<UnbindCameraData>>(
      `/biz/camera/list/unbind`,
      {
        params,
      },
    )
  }

  getCameraByRoomId(roomId: number) {
    return this.axios.get<BaseResponse<roomCameraData>>(
      `/biz/camera/room/${roomId}`,
    )
  }

  getCameraById(cameraId: number | string) {
    return this.axios.get<BaseResponse<CameraInfo>>(`/biz/camera/${cameraId}`)
  }

  getUserReport() {
    return this.axios.get(`/biz/report/list`)
  }

  getVideoList() {
    return this.axios.get(`/biz/video/list`)
  }

  getBuildingAdminList() {
    return this.axios.get(`/biz/buildingAdmin/list`)
  }

  getUserList() {
    return this.axios.get(`/biz/user/list`)
  }

  getRiskList() {
    return this.axios.get(`/biz/risk/list`)
  }

  getBuildingInfoById(buildingId: number | string) {
    return this.axios.get<BaseResponse<BuildingInfoData>>(
      `/biz/building/all/${buildingId}`,
    )
  }
}
