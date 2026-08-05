import { css } from '@emotion/css'
import {
  Breadcrumb,
  Button,
  Form,
  Input,
  Message,
  Popconfirm,
  Space,
  Table,
} from '@arco-design/web-react'
import { useState } from 'react'
import { usePagination } from '../../hooks/usePagination.ts'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
import { Link } from '../../components/Link'
import { BuildingAdminModal } from '../../components/BuildingAdminModal'
import {
  SearchUserParams,
  SystemUserDataRow,
} from '../../api/types/system-user.ts'
import { useAsyncFn, useDebounce } from 'react-use'
// import { CallBuildingAdminModal } from '../../components/CallBuildingAdminModal'
import { IconRefresh, IconUserAdd } from '@arco-design/web-react/icon'

export default function UserManagement() {
  const api = useAPI()
  const { pagination, pageNum, pageSize, setTotal, resetPage } = usePagination()
  const [formRef] = Form.useForm()
  const [userId, setUserId] = useState<number>()
  const [userData, setUserData] = useState<SystemUserDataRow>()
  const [isOpenAddUserModal, setIsOpenAddUserModal] = useState(false)
  const [isOpenUpdateUserModal, setIsOpenUpdateUserModal] = useState(false)

  const [searchValues, setSearchValues] = useState('')

  // const [isOpenCallBuildingAdminModal, setIsOpenCallBuildingAdminModal] =
  //   useState(false)
  // const [buildingId, setBuildingId] = useState<string | number>()

  const { data, isLoading, refetch } = useQuery(
    ['query-user-list', pageNum, pageSize],
    async () => {
      try {
        const values = { key: searchValues ?? '' }
        const response = await api.getSystemUserList_({
          ...values,
          pageNum,
          pageSize,
        })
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
      onSuccess: (data) => {
        setTotal(data?.total || 0)
      },
    },
  )

  useDebounce(
    () => {
      refetch()
    },
    300,
    [searchValues],
  )

  const [, onSearch] = useAsyncFn(async (values: SearchUserParams) => {
    resetPage()
    setSearchValues(values.key ?? '')
    await refetch()
  })

  return (
    <div>
      {/*<CallBuildingAdminModal*/}
      {/*  visible={isOpenCallBuildingAdminModal}*/}
      {/*  onClose={() => setIsOpenCallBuildingAdminModal(false)}*/}
      {/*  buildingId={buildingId}*/}
      {/*/>*/}

      <BuildingAdminModal
        visible={isOpenAddUserModal}
        onClose={() => {
          setIsOpenAddUserModal(false)
        }}
        title="添加用户信息"
        onSuccess={() => {
          setIsOpenAddUserModal(false)
          refetch()
        }}
      />

      <BuildingAdminModal
        userData={userData}
        visible={isOpenUpdateUserModal}
        userId={userId}
        onClose={() => {
          setIsOpenUpdateUserModal(false)
        }}
        title="编辑用户信息"
        isEdit={true}
        onSuccess={() => {
          setIsOpenUpdateUserModal(false)
          refetch()
        }}
      />

      <div
        className={css`
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        `}
      >
        <Breadcrumb style={{ marginBottom: '20px' }}>
          <Breadcrumb.Item>账户管理</Breadcrumb.Item>
        </Breadcrumb>

        <Button
          type="primary"
          size="small"
          onClick={(e) => {
            e.preventDefault()
            setIsOpenAddUserModal(true)
          }}
        >
          <IconUserAdd />
          添加用户
        </Button>
      </div>

      <Form
        form={formRef}
        onSubmit={onSearch}
        layout="inline"
        className={css``}
      >
        <Form.Item field="key" label="搜索">
          <Input
            value={searchValues}
            placeholder="搜索关键字"
            onChange={(value) => setSearchValues(value)}
            allowClear
            style={{ width: '200px' }}
          />
        </Form.Item>
        <Form.Item>
          {/*<Button*/}
          {/*  type="primary"*/}
          {/*  htmlType="submit"*/}
          {/*  loading={isSearching}*/}
          {/*  style={{ marginRight: '12px' }}*/}
          {/*>*/}
          {/*  <IconSearch />*/}
          {/*  筛选*/}
          {/*</Button>*/}
          <Button
            type="outline"
            htmlType="button"
            onClick={() => {
              formRef.resetFields()
              onSearch({ key: '' })
            }}
          >
            <IconRefresh />
            重置
          </Button>
        </Form.Item>
      </Form>

      <Table
        data={data?.rows}
        loading={isLoading}
        pagination={pagination}
        rowKey="userId"
        className={css`
          margin-top: 16px;
        `}
        columns={[
          {
            title: '用户姓名',
            dataIndex: 'nickName',
            key: 'nickName',
            render: (record, row) => (
              <Link
                className={css`
                  color: #000;
                `}
                key={record}
                to={`/homepage/userDetails/${row.userId}`}
              >
                {record}
              </Link>
            ),
          },
          {
            title: '用户角色',
            dataIndex: 'roles',
            key: 'roles',
            render: (roles) => roles[0]?.roleName || '-',
          },
          {
            title: '操作',
            dataIndex: 'userId',
            key: 'actions',
            render: (record, row) => (
              <Space
                className={css`
                  a {
                    color: #ff9900;
                  }
                `}
              >
                <Popconfirm
                  focusLock
                  title="请确认"
                  content="是否删除该用户？"
                  onOk={async () => {
                    await api.deleteSystemUser(record)
                    await refetch()
                  }}
                >
                  <Link to="#">删除</Link>
                </Popconfirm>
                <Link
                  to="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setUserId(record)
                    setUserData(row)
                    setIsOpenUpdateUserModal(true)
                  }}
                >
                  编辑
                </Link>
                {/*{row.roles[0]?.roleId === 3 && (*/}
                {/*  <Link*/}
                {/*    to="#"*/}
                {/*    onClick={(e) => {*/}
                {/*      e.preventDefault()*/}
                {/*      setIsOpenCallBuildingAdminModal(true)*/}
                {/*      setBuildingId(row.buildingId)*/}
                {/*    }}*/}
                {/*  >*/}
                {/*    呼叫*/}
                {/*  </Link>*/}
                {/*)}*/}
              </Space>
            ),
          },
        ]}
      />
    </div>
  )
}
