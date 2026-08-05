import {
  Breadcrumb,
  Button,
  Card,
  Message,
  Modal,
  Space,
} from '@arco-design/web-react'
import { css } from '@emotion/css'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
import { useState } from 'react'
import { useParams } from '../../hooks/useParams.ts'
import { Role, Sex } from '../../api/types/system-user.ts'
import { Link } from '../../components/Link'
import { EditElderInfoModal } from '../../components/EditElderInfoModal'
import dayjs from 'dayjs'
import { ConvertNameDisplay } from '../../components/ConvertNameDisplay'
import { useCameraStatus } from '../../hooks/useCameraStatus.ts'
import { CameraStatus } from '../../api/types/camera.ts'

export default function ElderDetails() {
  const api = useAPI()
  const { userId } = useParams<{ userId: string }>()
  const [isOpenUpdateElderModal, setIsOpenUpdateElderModal] = useState(false)
  const [unBindModal, setUnBindModal] = useState(false)

  const { data, refetch } = useQuery(
    ['elder-report', userId],
    async () => {
      const response = await api.getSystemUserById(userId!)
      if (!response.data.data) {
        throw new Error('No Data')
      }
      return response.data.data
    },
    {
      enabled: !!userId,
    },
  )
  const unBindRoom = async () => {
    if (!userId) return
    try {
      await api.updateRooms({
        userId: +userId,
        checkOut: true,
        id: data!.roomId as unknown as number,
        buildingId: null,
      })
      Message.success('解绑成功')
      setUnBindModal(false)
    } catch {
      Message.error('解绑失败')
    }
  }
  const { text } = useCameraStatus(data?.cameraStatus ?? CameraStatus.unbound)

  return (
    <div>
      <EditElderInfoModal
        visible={isOpenUpdateElderModal}
        onClose={() => setIsOpenUpdateElderModal(false)}
        onSuccess={async () => {
          setIsOpenUpdateElderModal(false)
          await refetch()
        }}
        title="编辑长辈信息"
        defaultData={data}
        isEdit={true}
      />

      <Breadcrumb style={{ marginBottom: '20px' }}>
        <Breadcrumb.Item>
          <Link
            to="/homepage/seniorManagement"
            style={{
              textDecoration: 'none',
              color: '#FF9900',
              transition: 'color 0.3s',
            }}
          >
            长辈管理
          </Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>长辈详情</Breadcrumb.Item>
      </Breadcrumb>
      <Card
        bordered={false}
        className={css`
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
          padding: 10px;
        `}
      >
        <h3
          className={css`
            border-left: 3px solid rgb(var(--primary-6));
            padding-left: 12px;
            border-radius: 2px;
            margin-bottom: 30px;
          `}
        >
          身份卡信息
        </h3>

        <Space
          direction="vertical"
          size="medium"
          className={css`
            margin-bottom: 100px;
            span {
              font-size: 15px;
            }
          `}
        >
          <Space size={100}>
            <span>姓名</span>
            <span>{data?.nickName}</span>
          </Space>
          <Space size={100}>
            <span>性别</span>
            <span>{data?.sex === Sex.Man ? '男' : '女'}</span>
          </Space>
          <Space size={70}>
            <span>联系方式</span>
            <span>{data?.phonenumber}</span>
          </Space>
          <Space size={100}>
            <span>生日</span>
            <span>{data?.birth}</span>
          </Space>
          <Space size={100}>
            <span>年龄</span>
            <span>{dayjs().diff(dayjs(data?.birth), 'year')}岁</span>
          </Space>
          {data?.roles?.[0].roleId === Role.BuildingAdmin && (
            <Space size={68}>
              <span>管理位置</span>
              {data?.buildingId && (
                <ConvertNameDisplay
                  id={data.buildingId}
                  type="building"
                ></ConvertNameDisplay>
              )}
            </Space>
          )}
          <Space size={68}>
            <span>居住房间</span>
            <span>{`${data?.buildingName}-${data?.floorName}-${data?.roomName}`}</span>
          </Space>
          <Space size={70}>
            <span>电子邮件</span>
            <span>{data?.email}</span>
          </Space>
          <Space size={52}>
            <span>摄像头情况</span>
            <span>{text}</span>
          </Space>
          <Space size={70}>
            <span>家庭地址</span>
            <span>{data?.address}</span>
          </Space>
          <Space size={70}>
            <span>生活管家</span>
            <span>{data?.managers?.join(',')}</span>
          </Space>
        </Space>

        <div>
          <Button
            type="primary"
            onClick={(e) => {
              e.preventDefault()
              setIsOpenUpdateElderModal(true)
            }}
            className={css`
              padding: 0 26px;
              margin-right: 20px;
            `}
          >
            编辑
          </Button>
          <Button
            type="primary"
            onClick={(e) => {
              e.preventDefault()
              setUnBindModal(true)
            }}
            className={css`
              padding: 0 26px;
            `}
          >
            解绑房间
          </Button>
          <Modal
            onCancel={() => setUnBindModal(false)}
            footer={null}
            visible={unBindModal}
            title="您确定解绑房间吗?"
          >
            <div>此操作将会解除长辈与房间的绑定,您确定要解绑吗?</div>
            <Space
              className={css`
                margin-top: 16px;
                padding: 12px 0;
                display: flex;
                justify-content: end;
              `}
            >
              <Button
                type="outline"
                onClick={() => {
                  setUnBindModal(false)
                }}
              >
                取消
              </Button>
              <Button type="primary" onClick={() => unBindRoom()}>
                确定
              </Button>
            </Space>
          </Modal>
        </div>
      </Card>
    </div>
  )
}
