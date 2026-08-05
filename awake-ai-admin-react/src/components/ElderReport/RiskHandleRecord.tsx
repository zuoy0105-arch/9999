import { FC } from 'react'
import { css } from '@emotion/css'
import { Form, Input, Select, DatePicker, Button } from '@arco-design/web-react'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'

export const RiskHandleRecord: FC<{ userId: number }> = ({ userId }) => {
  const api = useAPI()
  useQuery(
    ['getRiskProcessingLogs'],
    async () => {
      const data = await api.getRiskProcessingLogs({
        userId,
      })
      console.log(data.data)
      return data.data
    },
    {
      enabled: !!userId,
    },
  )
  return (
    <div>
      <h3
        className={css`
          border-left: 3px solid rgb(var(--primary-6));
          padding-left: 12px;
          border-radius: 2px;
          margin-bottom: 30px;
        `}
      >
        风险处理日志内容
      </h3>
      <Form layout="inline">
        <Form.Item label="搜索">
          <Input placeholder="搜索内容" style={{ width: '200px' }} />
        </Form.Item>
        <Form.Item>
          <Select placeholder="活动等级" style={{ width: '200px' }} />
        </Form.Item>
        <Form.Item>
          <DatePicker.RangePicker style={{ width: '250px' }} />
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
    </div>
  )
}
