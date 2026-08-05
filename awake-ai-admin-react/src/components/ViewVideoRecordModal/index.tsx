import { FC } from 'react'
import { Button, Modal, Space } from '@arco-design/web-react'
import { css } from '@emotion/css'
import { VideosType } from '../../api/types/elder-risk.ts'

export interface ViewVideoRecordModalProps {
  videoList?: VideosType[]
  visible?: boolean
  onClose?: () => void
}

export const ViewVideoRecordModal: FC<ViewVideoRecordModalProps> = ({
  videoList,
  visible,
  onClose,
}) => {
  return (
    <Modal
      title="查看回放"
      visible={visible}
      onCancel={onClose}
      unmountOnExit
      mountOnEnter
      footer={null}
    >
      <video
        src={videoList?.[0].src}
        controls
        className={css`
          width: 100%;
          height: auto;
        `}
      />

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
          完成
        </Button>
      </Space>
    </Modal>
  )
}
