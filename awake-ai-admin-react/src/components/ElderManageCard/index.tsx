import { FC } from 'react'
import { Link } from '../Link'
import { Avatar, Card, Tag } from '@arco-design/web-react'
import { css } from '@emotion/css'
import { FinalRiskType } from '../../api/types/elder-risk.ts'
import { IconLocation, IconVideoCamera } from '@arco-design/web-react/icon'
import { CameraStatus } from '../../api/types/camera.ts'
import { useCameraStatus } from '../../hooks/useCameraStatus.ts'

export const ElderManageCard: FC<{
  riskType: FinalRiskType
  userId: number
  roomName: string
  name: string
  avatarURL?: string
  adminName: string
  cameraStatus: CameraStatus
}> = ({
  riskType,
  userId,
  roomName,
  name,
  avatarURL,
  adminName,
  cameraStatus,
}) => {
  const { text: cameraText, color: cameraColor } = useCameraStatus(cameraStatus)
  const riskColor =
    {
      [FinalRiskType.RiskMid]: 'rgb(var(--primary-6))',
      [FinalRiskType.High]: 'rgb(var(--danger-6))',
      [FinalRiskType.RiskNone]: 'rgb(var(--success-4))',
    }[riskType] ?? 'rgb(var(--primary-6))'
  const tagColor =
    {
      [FinalRiskType.RiskMid]: 'orange',
      [FinalRiskType.High]: 'red',
      [FinalRiskType.RiskNone]: 'green',
    }[riskType] ?? 'orange'
  const tagText = {
    [FinalRiskType.RiskMid]: '中风险',
    [FinalRiskType.High]: '高风险',
    [FinalRiskType.RiskNone]: '无风险',
  }[riskType]

  return (
    <>
      <Link
        to={`/homepage/seniorDetails/${userId}`}
        style={{ textDecoration: 'none' }}
      >
        <Card
          className={css`
            width: 100%;
            height: 190px;
            border-radius: 10px;
            display: flex;
            align-self: center;
            justify-content: center;
            padding: 12px 16px;
            > .arco-card-body {
              padding: 0;
              position: relative;
              width: 100%;
              height: 100%;
              display: flex;
              flex-direction: column;
            }
          `}
          style={{ border: `1px solid ${riskColor}` }}
        >
          <Tag
            color={tagColor}
            className={css`
              position: absolute;
              top: 0;
              right: 0;
            `}
          >
            {tagText}
          </Tag>

          <div
            className={css`
              display: flex;
              padding-top: 14px;
            `}
          >
            <Avatar size={44} shape="square">
              {avatarURL ? <img alt="" src={avatarURL} /> : name}
            </Avatar>

            <div
              className={css`
                width: 1px;
                height: 36px;
                background: var(--color-border-3);
                margin: 4px 12px 0;
              `}
            ></div>

            <div
              className={css`
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 2px;
              `}
            >
              <div
                className={css`
                  font-size: 16px;
                  font-weight: 400;
                  line-height: 22px;
                `}
              >
                {name}
              </div>
              <div
                className={css`
                  font-size: 12px;
                  font-weight: 400;
                  line-height: 17px;
                  margin-top: 2px;
                `}
              >
                生活管家: {adminName}
              </div>

              <div
                className={css`
                  font-size: 14px;
                  font-weight: 400;
                  line-height: 24px;
                  margin-top: 14px;
                `}
              >
                <IconLocation style={{ marginRight: '8px' }} />
                房间号: {roomName}
              </div>

              <div
                className={css`
                  font-size: 14px;
                  font-weight: 400;
                  line-height: 24px;
                  margin-top: 14px;
                `}
                color={cameraColor}
              >
                <IconVideoCamera style={{ marginRight: '8px' }} />
                摄像头情况: {cameraText}
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </>
  )
}
