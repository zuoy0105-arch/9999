import { FC, useEffect, useState } from 'react'
import { useAPI } from '../../hooks/useAPI.ts'
import { BuildingInfoData } from '../../api/types/building-info.ts'
import { RoomInfo } from '../../api/types/room-and-user-info.tsx'

export interface ConvertNameDisplayProps {
  id: number
  type: 'room' | 'building' // 添加 type 属性来区分获取房间或建筑信息
}

export const ConvertNameDisplay: FC<ConvertNameDisplayProps> = ({
  id,
  type,
}) => {
  const api = useAPI()
  const [name, setName] = useState('')
  const fetchData = async () => {
    try {
      let response
      if (type === 'room') {
        response = await api.getRoomAndUserByRoomId(id)
        const roomInfo: RoomInfo = response.data.data.roomInfo
        setName(roomInfo.name)
      } else if (type === 'building') {
        response = await api.getBuildingInfoById(id)
        const buildingInfo: BuildingInfoData = response.data.data
        setName(buildingInfo.name)
      }
    } catch (error) {
      console.error(`Error fetching ${type} name:`, error)
    }
  }

  useEffect(() => {
    if (id) {
      fetchData()
    }
    return () => setName('')
  }, [api, id, type])

  return <span>{name || '-'}</span>
}
