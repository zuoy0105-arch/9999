import { FC, useState } from 'react'
import { css } from '@emotion/css'
import { Avatar, Button, Card, Grid, Tag } from '@arco-design/web-react'
import { FinalRiskType, VideosType } from '../../api/types/elder-risk.ts'
import dayjs, { Dayjs } from 'dayjs'
import { CallBuildingAdminModal } from '../CallBuildingAdminModal'
import { ViewVideoRecordModal } from '../ViewVideoRecordModal'
import { Link } from '../Link'
import { IconLocation } from '@arco-design/web-react/icon'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
const { GridItem } = Grid
export const ElderRiskWarningCard: FC<{
  riskType: FinalRiskType
  userId: number
  name: string
  avatarURL?: string
  videoList?: VideosType[]
  time?: Dayjs | string | number
  dictLabel?: string
}> = ({ riskType, dictLabel, userId, name, avatarURL, time, videoList }) => {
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
  const [isOpenCallBuildingAdminModal, setIsOpenCallBuildingAdminModal] =
    useState(false)
  const [isOpenViewVideoRecordModal, setIsViewVideoRecordModal] =
    useState(false)
  const [curBuildingId, setCurBuildingId] = useState(0)
  const api = useAPI()
  const { data } = useQuery(['query-system-user-info', userId], async () => {
    const response = await api.getSystemUserInfoById(userId!)
    if (!response.data.data) {
      throw new Error('No Data')
    }
    return response.data.data
  })
  return (
    <>
      <CallBuildingAdminModal
        visible={isOpenCallBuildingAdminModal}
        onClose={() => setIsOpenCallBuildingAdminModal(false)}
        buildingId={curBuildingId}
      />
      <ViewVideoRecordModal
        videoList={videoList}
        visible={isOpenViewVideoRecordModal}
        onClose={() => setIsViewVideoRecordModal(false)}
      />
      <Link
        to={`/homepage/seniorReport/${userId}`}
        style={{ textDecoration: 'none' }}
      >
        <Card
          className={css`
            width: 100%;
            height: 195px;
            border-radius: 10px;
            display: flex;
            align-items: center;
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
          style={{
            border: `1px solid ${riskColor}`,
          }}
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
              height: 70px;
            `}
          >
            <Avatar size={44} shape="square">
              {avatarURL ? <img alt="" src={avatarURL} /> : name}
            </Avatar>
            <div
              className={css`
                width: 1px;
                height: 36px;
                background-color: var(--color-border-3);
                margin: 4px 12px 0;
              `}
            />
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
              {time ? (
                <div>{dayjs(time).format('YYYY年MM月DD日 HH:mm:ss')}</div>
              ) : null}
              {dictLabel ? (
                <div>
                  <Tag
                    size="large"
                    color={tagColor}
                    bordered
                    className={css`
                      padding: 4px 12px;
                    `}
                  >
                    {dictLabel}
                  </Tag>
                </div>
              ) : null}
            </div>
          </div>
          <div
            className={css`
              font-size: 14px;
              font-weight: 400;
              line-height: 24px;
              margin-top: 14px;
              height: auto;
            `}
          >
            <Grid colGap={4} rowGap={10}>
              <GridItem span={16}>
                <IconLocation style={{ marginRight: '8px' }} />
                {data?.buildingName}-{data?.floorName}-{data?.roomName}
              </GridItem>
              <GridItem span={8}>
                年龄：{dayjs().diff(dayjs(data?.birth), 'year')}岁
              </GridItem>
              <GridItem style={{ whiteSpace: 'nowrap' }} span={16}>
                联系方式：{data?.phonenumber}
              </GridItem>
              <GridItem span={8}>
                性别：{data?.sex === '1' ? '女' : '男'}
              </GridItem>
            </Grid>
            <div
              className={css`
                display: flex;
                justify-content: end;
                gap: 12px;
                margin-top: 4px;
              `}
            >
              {riskType === FinalRiskType.High ? (
                <Button
                  type="primary"
                  size="small"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setIsViewVideoRecordModal(true)
                  }}
                >
                  查看回放
                </Button>
              ) : null}
              <Button
                type="primary"
                size="small"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setCurBuildingId(data!.buildingId!)
                  setIsOpenCallBuildingAdminModal(true)
                }}
              >
                联系楼管
              </Button>
            </div>
          </div>
        </Card>
      </Link>
    </>
  )
}
