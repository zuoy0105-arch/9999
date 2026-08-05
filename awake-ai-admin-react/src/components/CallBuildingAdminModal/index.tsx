import { FC } from 'react'
import { Button, Modal, Space, Typography } from '@arco-design/web-react'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
import { css } from '@emotion/css'

export interface CallBuildingAdminModalProps {
  visible?: boolean
  onClose?: () => void
  buildingId?: string | number
}

export const CallBuildingAdminModal: FC<CallBuildingAdminModalProps> = ({
  visible,
  onClose,
  buildingId,
}) => {
  const api = useAPI()
  // const [resPhone, setResPhone] = useState('')

  const { data } = useQuery(
    ['callBuildingAdminModal', buildingId],
    async () => {
      const response = await api.getManagementByBuildingId(buildingId!)
      if (!response.data.data) {
        throw new Error('No Data')
      }
      return response.data.data
    },
    {
      enabled: visible,
    },
  )

  return (
    <Modal
      visible={visible}
      onCancel={() => {
        onClose?.()
      }}
      title="联系楼管"
      unmountOnExit
      mountOnEnter
      footer={null}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        <Typography.Text>
          楼管电话:
          {Object.values(data?.manager_phone || {}).join('，') ||
            '未绑定楼栋无法呼叫'}
        </Typography.Text>
        <Typography.Text>
          楼管:{' '}
          {Object.keys(data?.manager_phone || {}).join('，') ||
            '未绑定楼栋无法呼叫'}
        </Typography.Text>
        <Typography.Text>
          楼栋电话: {data ? data.building_phone : '未绑定楼栋'}
        </Typography.Text>
      </div>

      <Space
        className={css`
          margin-top: 16px;
          padding: 12px 0;
          display: flex;
          justify-content: end;
        `}
      >
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => {
            onClose?.()
          }}
        >
          关闭
        </Button>
      </Space>
    </Modal>
  )
}
