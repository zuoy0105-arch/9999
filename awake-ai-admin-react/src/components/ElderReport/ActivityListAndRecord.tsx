import { FC, useState } from 'react'
import { css } from '@emotion/css'
import { Button, Form, Input, Table, Tag } from '@arco-design/web-react'
import { useAPI } from '../../hooks/useAPI.ts'
import { useQuery } from 'react-query'
import { User } from '../../api/types/user.tsx'
import { FinalRiskType } from '../../api/types/elder-risk.ts'
import { ViewVideoRecordModal } from '../ViewVideoRecordModal'
import { usePagination } from '../../hooks/usePagination.ts'

export const ActivityListAndRecord: FC = () => {
  const api = useAPI()
  const pagination = usePagination()

  const [isOpenViewVideoRecordModal, setIsViewVideoRecordModal] =
    useState(false)
  const [user] = useState<User>()
  const { data } = useQuery(['getElderActionByUser', user], async () => {
    const response = await api.getElderActionByUser(user!)
    return response.data.data
  })

  return (
    <div>
      <ViewVideoRecordModal
        visible={isOpenViewVideoRecordModal}
        onClose={() => setIsViewVideoRecordModal(false)}
      />
      <h3
        className={css`
          border-left: 3px solid rgb(var(--primary-6));
          padding-left: 12px;
          border-radius: 2px;
          margin-bottom: 30px;
        `}
      >
        活动列表和回放
      </h3>

      <Form layout="inline">
        <Form.Item label="搜索活动">
          <Input placeholder="请输入要搜索活动" style={{ width: '200px' }} />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            style={{ marginRight: '12px' }}
          >
            搜索
          </Button>
          <Button type="outline" htmlType="button">
            导出
          </Button>
        </Form.Item>
      </Form>

      <Table
        data={data?.rows}
        pagination={pagination}
        className={css`
          margin-top: 16px;
        `}
        columns={[
          {
            title: '活动名称',
            dataIndex: 'activityName',
          },
          {
            title: '活动位置',
            dataIndex: 'activityPosition',
          },
          {
            title: '起始时间',
            dataIndex: 'beginTime',
          },
          {
            title: '终止时间',
            dataIndex: 'endTime',
          },
          {
            title: '活动等级',
            dataIndex: 'riskType',
            render: (riskType) => (
              <Tag
                color={
                  riskType === FinalRiskType.High
                    ? 'red'
                    : riskType === FinalRiskType.RiskMid
                      ? 'orange'
                      : 'default'
                }
              >
                {riskType === FinalRiskType.High
                  ? '高风险'
                  : riskType === FinalRiskType.RiskMid
                    ? '中风险'
                    : '无风险'}
              </Tag>
            ),
          },
          {
            title: '操作',
            dataIndex: 'riskType',
            render: (riskType) =>
              riskType === FinalRiskType.High && (
                <Button
                  type="primary"
                  size="small"
                  onClick={(e) => {
                    e.preventDefault()
                    setIsViewVideoRecordModal(true)
                  }}
                >
                  查看回放
                </Button>
              ),
          },
        ]}
      />
    </div>
  )
}
