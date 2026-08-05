import { Breadcrumb, Button, Card, Space } from '@arco-design/web-react'
import { css } from '@emotion/css'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
import { BuildingAdminModal } from '../../components/BuildingAdminModal'
import { useParams } from '../../hooks/useParams.ts'
import { Role, Sex } from '../../api/types/system-user.ts'
import { Link } from '../../components/Link'
import { UpdatePasswordModal } from '../../components/UpdatePasswordModal'
import dayjs from 'dayjs'
export default function UserManagementDetails() {
  const api = useAPI()
  const { userId } = useParams()
  const { data, refetch } = useQuery(
    ['query-system-user-info', userId],
    async () => {
      const response = await api.getSystemUserInfoById(userId!)
      if (!response.data.data) {
        throw new Error('No Data')
      }
      console.log(response.data.data)
      return response.data.data
    },
  )

  const [isOpenUpdateUserModal, setIsOpenUpdateUserModal] = useState(false)
  const [isOpenUpdatePasswordModal, setIsOpenUpdatePasswordModal] =
    useState(false)

  return (
    <div>
      <BuildingAdminModal
        visible={isOpenUpdateUserModal}
        onClose={() => {
          setIsOpenUpdateUserModal(false)
        }}
        title="编辑用户信息"
        defaultData={data}
        isEdit={true}
        onSuccess={() => {
          setIsOpenUpdateUserModal(false)
          refetch()
        }}
      />
      <UpdatePasswordModal
        visible={isOpenUpdatePasswordModal}
        defaultData={data}
        onClose={() => {
          setIsOpenUpdatePasswordModal(false)
        }}
        onSuccess={() => {
          setIsOpenUpdatePasswordModal(false)
        }}
      />

      <Breadcrumb style={{ marginBottom: '20px' }}>
        <Breadcrumb.Item>
          <Link
            to="/homepage/userList"
            style={{
              textDecoration: 'none',
              color: '#FF9900',
              transition: 'color 0.3s',
            }}
          >
            账户管理
          </Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>账户详情</Breadcrumb.Item>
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
          <Space size={84}>
            <span>用户名</span>
            <span>{data?.userName}</span>
          </Space>
          <Space size={100}>
            <span>性别</span>
            <span>{data?.sex === Sex.Man ? '男' : '女'}</span>
          </Space>
          <Space size={100}>
            <span>生日</span>
            <span>{data?.birth}</span>
          </Space>
          <Space size={100}>
            <span>年龄</span>
            <span>{dayjs().diff(dayjs(data?.birth), 'year')}岁</span>
          </Space>
          <Space size={100}>
            <span>角色</span>
            <span>{data?.roles[0]?.roleName}</span>
          </Space>
          {data?.roles[0].roleId === Role.BuildingAdmin ? (
            <Space size={70}>
              <span>管理位置</span>
              <span>{data.buildingName}</span>
            </Space>
          ) : null}
          <Space size={70}>
            <span>居住房间</span>
            <span>
              {data?.buildingName}-{data?.floorName}-{data?.roomName}
            </span>
          </Space>
          <Space size={70}>
            <span>联系方式</span>
            <span>{data?.phonenumber}</span>
          </Space>
          <Space size={70}>
            <span>家庭地址</span>
            <span>{data?.address}</span>
          </Space>
        </Space>

        <div style={{ display: 'flex', gap: '10px' }}>
          {/*<Button*/}
          {/*  type="primary"*/}
          {/*  onClick={(e) => {*/}
          {/*    e.preventDefault()*/}
          {/*    setIsOpenUpdateUserModal(true)*/}
          {/*  }}*/}
          {/*  className={css`*/}
          {/*    padding: 0 26px;*/}
          {/*  `}*/}
          {/*>*/}
          {/*  编辑*/}
          {/*</Button>*/}
          <Button
            type="primary"
            onClick={(e) => {
              e.preventDefault()
              setIsOpenUpdatePasswordModal(true)
            }}
            className={css`
              padding: 0 26px;
            `}
          >
            修改密码
          </Button>
        </div>
      </Card>
    </div>
  )
}
