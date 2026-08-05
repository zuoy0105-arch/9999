import {
  Avatar,
  Breadcrumb,
  Button,
  Card,
  Divider,
  Message,
  Space,
  Tabs,
  Tag,
  Tooltip,
} from '@arco-design/web-react'
import { css } from '@emotion/css'
import { ReactNode, useState } from 'react'
import { ActivityReport } from '../../components/ElderReport/ActivityReport.tsx'
import { ActivityListAndRecord } from '../../components/ElderReport/ActivityListAndRecord.tsx'
import { RiskHandleRecord } from '../../components/ElderReport/RiskHandleRecord.tsx'
import { HealthReport } from '../../components/ElderReport/HealthReport.tsx'
import {
  IconClockCircle,
  IconLocation,
  IconMan,
  IconPhone,
  IconUser,
  IconVideoCamera,
  IconWoman,
} from '@arco-design/web-react/icon'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
import { EditElderInfoModal } from '../../components/EditElderInfoModal'
import { Sex } from '../../api/types/system-user.ts'
import { useParams } from '../../hooks/useParams.ts'
import { Link } from '../../components/Link'
import { FinalRiskType } from '../../api/types/elder-risk.ts'
import dayjs from 'dayjs'
import { useCameraStatus } from '../../hooks/useCameraStatus.ts'
import { CameraStatus } from '../../api/types/camera.ts'

export interface InfoItem {
  label: ReactNode
  icon: ReactNode
  value: ReactNode
}

export default function ElderReport() {
  const { userId } = useParams<{ userId: string }>()
  const [selectedKey, setSelectedKey] = useState('0')
  const [isEditing, setIsEditing] = useState(false)
  const api = useAPI()
  const { data, refetch } = useQuery(
    ['elder-report', userId],
    async () => {
      try {
        const response = await api.getSystemUserById(userId!)
        return response.data.data
      } catch (error) {
        if (error instanceof Error) {
          Message.error(error.message)
        } else {
          Message.error('操作失败，请稍后重试')
        }
      }
    },
    {
      enabled: !!userId,
    },
  )
  const { data: risk } = useQuery(
    ['get-Elder-By-Risk-List'],
    async () => {
      try {
        const response = await api.getElderByRisk({ riskType: 4 })
        return response.data.data.rows.find((v) => v.userId === Number(userId))
      } catch (error) {
        if (error instanceof Error) {
          Message.error(error.message)
        } else {
          Message.error('操作失败，请稍后重试')
        }
      }
    },
    {
      enabled: !!userId,
    },
  )
  const tagColor = {
    [FinalRiskType.RiskMid]: 'orange',
    [FinalRiskType.High]: 'red',
    [FinalRiskType.RiskNone]: 'green',
  }[risk?.finalRiskType ?? FinalRiskType.RiskMid]
  const tagText = {
    [FinalRiskType.RiskMid]: '中风险',
    [FinalRiskType.High]: '高风险',
    [FinalRiskType.RiskNone]: '无风险',
  }[risk?.finalRiskType ?? FinalRiskType.RiskMid]
  const { text } = useCameraStatus(data?.cameraStatus ?? CameraStatus.unbound)
  const infos: InfoItem[] = data
    ? [
        data?.birth
          ? {
              label: '生日',
              value: `${data.birth}`,
              icon: <IconClockCircle />,
            }
          : null,
        data?.birth
          ? {
              label: '年龄',
              value: `${dayjs().diff(dayjs(data?.birth), 'year')}岁`,
              icon: <IconClockCircle />,
            }
          : null,
        data?.sex
          ? {
              label: '性别',
              value: {
                [Sex.Man]: '男',
                [Sex.Woman]: '女',
              }[data.sex],
              icon: {
                [Sex.Man]: <IconMan />,
                [Sex.Woman]: <IconWoman />,
              }[data.sex],
            }
          : null,
        data?.roomName
          ? {
              label: '房间号',
              value: `${data.buildingName}-${data.floorName}-${data.roomName}`,
              icon: <IconLocation />,
            }
          : null,
        {
          label: '生活管家', // TODO: 待确认
          value: `${data.managers?.join(',') ?? '-'}`,
          icon: <IconUser />,
        },
        data?.phonenumber
          ? {
              label: '联系方式',
              value: `${data?.phonenumber}`,
              icon: <IconPhone />,
            }
          : null,
        {
          label: '摄像头情况',
          value: text,
          icon: <IconVideoCamera />,
        },
      ]
        .filter((x) => x)
        .map((x) => x as InfoItem)
    : []

  return (
    <>
      <EditElderInfoModal
        visible={isEditing}
        onClose={() => setIsEditing(false)}
        onSuccess={async () => {
          setIsEditing(false)
          await refetch()
        }}
        title="编辑长辈信息"
        defaultData={data}
        isEdit={true}
      />
      <Breadcrumb style={{ marginBottom: '20px' }}>
        <Breadcrumb.Item>
          <Link
            to="/homepage/index"
            style={{
              textDecoration: 'none',
              color: '#FF9900',
              transition: 'color 0.3s',
            }}
          >
            工作台
          </Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>{`${data?.nickName}的行为报告`}</Breadcrumb.Item>
      </Breadcrumb>

      <Tabs
        style={{ marginTop: '12px' }}
        activeTab={selectedKey}
        onChange={setSelectedKey}
      >
        <Tabs.TabPane key="0" title="活动报告" />
        <Tabs.TabPane key="1" title="风险活动列表和回放" />
        <Tabs.TabPane key="2" title="风险处理日志" />
        <Tabs.TabPane key="3" title="健康报告" />
      </Tabs>

      <div
        className={css`
          display: grid;
          grid-template-columns: 1fr 235px;
          padding: 24px 0;
          gap: 20px;
        `}
      >
        <div
          className={css`
            padding: 24px 20px;
            box-shadow: 0 4px 24px 0 #0000001f;
            border-radius: 6px;
          `}
        >
          {
            {
              '0': <ActivityReport />,
              '1': <ActivityListAndRecord />,
              '2': data?.userId ? (
                <RiskHandleRecord userId={data.userId} />
              ) : null,
              '3': <HealthReport />,
            }[selectedKey]
          }
        </div>
        <Card
          bordered={false}
          className={css`
            box-shadow: 0 4px 24px 0 #0000001f;
            width: 235px;
            min-height: 600px;
            border-radius: 6px;
          `}
        >
          <Space
            direction="vertical"
            className={css`
              display: flex;
              gap: 8px;
            `}
          >
            <Space
              direction="vertical"
              className={css`
                display: flex;
                justify-content: center;
                align-items: center;
              `}
            >
              <Avatar size={70} shape="square">
                {data?.avatar ? (
                  <img src={data?.avatar} alt={data?.avatar} />
                ) : (
                  data?.nickName
                )}
              </Avatar>

              <p
                className={css`
                  font-size: 14px;
                  font-weight: 500;
                  line-height: 150%;
                `}
              >
                {data?.nickName}
              </p>

              <Tag color={tagColor}>{tagText}长辈</Tag>
            </Space>
            <Divider />
            <Space
              direction="vertical"
              className={css`
                display: flex;
                gap: 12px;
                padding-bottom: 70px;
              `}
            >
              {infos.map((info, index) => (
                <div
                  key={index}
                  className={css`
                    display: flex;
                    gap: 12px;
                    align-items: center;
                  `}
                >
                  <div
                    className={css`
                      width: 34px;
                      height: 34px;
                      background: #fff4e4;
                      border-radius: 4px;
                      display: flex;
                      justify-content: center;
                      align-items: center;
                      svg {
                        width: 22px;
                        height: 22px;
                        color: rgb(var(--primary-6));
                      }
                    `}
                  >
                    {info.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Tooltip content={info.value}>
                      <p
                        style={{
                          fontSize: '14px',
                          whiteSpace: 'nowrap',
                          width: '100%',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {info.value}
                      </p>
                    </Tooltip>
                    <p style={{ fontSize: '12px' }}>{info.label}</p>
                  </div>
                </div>
              ))}
            </Space>
            <div
              className={css`
                display: flex;
                justify-content: center;
                align-items: center;
              `}
            >
              <Button type="primary" onClick={() => setIsEditing(true)}>
                编辑
              </Button>
            </div>
          </Space>
        </Card>
      </div>
    </>
  )
}
