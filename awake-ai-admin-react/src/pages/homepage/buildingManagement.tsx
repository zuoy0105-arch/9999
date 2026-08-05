import { css } from '@emotion/css'
import {
  Breadcrumb,
  Button,
  Form,
  Input,
  Message,
  Modal,
  Popconfirm,
  Space,
  Table,
} from '@arco-design/web-react'
import { usePagination } from '../../hooks/usePagination.ts'
import { useAPI } from '../../hooks/useAPI.ts'
import { useQuery } from 'react-query'
import { BuildingAdminModal } from '../../components/BuildingAdminModal'
import { useState } from 'react'
import { Link } from '../../components/Link'
import {
  Role,
  SearchUserParams,
  SystemUserDataRow,
} from '../../api/types/system-user.ts'
import { useAsyncFn, useDebounce } from 'react-use'
import { CallBuildingAdminModal } from '../../components/CallBuildingAdminModal'
import { ConvertNameDisplay } from '../../components/ConvertNameDisplay'
import { IconRefresh } from '@arco-design/web-react/icon'
import { BindingBuildingAdminModal } from '../../components/BindingBuildingAdminModal'

export default function BuildingManagement() {
  const api = useAPI()
  const { pagination, pageNum, pageSize, setTotal, resetPage } = usePagination()
  const [formRef] = Form.useForm<SearchUserParams>()
  const [userId, setUserId] = useState<number>()
  const [userData, setUserData] = useState<SystemUserDataRow>()
  const [isOpenAddUserModal, setIsOpenAddUserModal] = useState(false)
  const [isOpenUpdateUserModal, setIsOpenUpdateUserModal] = useState(false)

  const [searchValues, setSearchValues] = useState<SearchUserParams | null>(
    null,
  )
  const [isOpenCallBuildingAdminModal, setIsOpenCallBuildingAdminModal] =
    useState(false)
  const [buildingId, setBuildingId] = useState<string | number>()

  const params: SearchUserParams = {
    pageNum: pageNum,
    pageSize: pageSize,
    roleIds: Role.BuildingAdmin,
  }
  const { data, isLoading, refetch } = useQuery(
    ['query-system-user-list', params],
    async () => {
      try {
        const values = searchValues || { key: '' }
        const response = await api.getSystemUserList_({
          ...values,
          ...params,
          roleIds: 3,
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
  const [unBindModal, setUnBindModal] = useState(false)

  const unBindRoom = async () => {
    if (!userData && !userId) return
    try {
      await api.updateSystemUser({
        buildingId: null,
        userName: userData!.userName,
        userId,
        roleIds: [Role.BuildingAdmin],
      })
      Message.success('解绑成功')
      await refetch()
      setUnBindModal(false)
    } catch {
      Message.error('解绑失败')
    }
  }

  const [, onSearch] = useAsyncFn(async (values: SearchUserParams) => {
    resetPage()
    setSearchValues(values)
    await refetch()
  })
  useDebounce(
    () => {
      onSearch(searchValues as SearchUserParams)
    },
    300,
    [searchValues],
  )
  return (
    <div>
      <CallBuildingAdminModal
        visible={isOpenCallBuildingAdminModal}
        onClose={() => setIsOpenCallBuildingAdminModal(false)}
        buildingId={buildingId}
      />
      <Modal
        onCancel={() => setUnBindModal(false)}
        footer={null}
        visible={unBindModal}
        title="您确定解绑吗?"
      >
        <div>此操作将会解除与楼栋的绑定,您确定要解绑吗?</div>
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
      <BindingBuildingAdminModal
        visible={isOpenAddUserModal}
        onClose={() => {
          setIsOpenAddUserModal(false)
        }}
        title="添加楼管信息"
        onSuccess={async () => {
          setIsOpenAddUserModal(false)
          await refetch()
        }}
      />

      <BuildingAdminModal
        visible={isOpenUpdateUserModal}
        userId={userId}
        userData={userData as SystemUserDataRow}
        onClose={() => {
          setIsOpenUpdateUserModal(false)
        }}
        title="编辑楼管信息"
        isEdit={true}
        isBuildingAdmin={true}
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
          <Breadcrumb.Item>楼管管理</Breadcrumb.Item>
        </Breadcrumb>
        <div>
          {/*<Button*/}
          {/*  type="primary"*/}
          {/*  size="small"*/}
          {/*  className={css`*/}
          {/*    margin-right: 10px;*/}
          {/*  `}*/}
          {/*  onClick={(e) => {*/}
          {/*    e.preventDefault()*/}
          {/*    setIsOpenAddUserModal(true)*/}
          {/*  }}*/}
          {/*>*/}
          {/*  <IconUserAdd />*/}
          {/*  创建楼管*/}
          {/*</Button>*/}
          {/*<Button*/}
          {/*  type="primary"*/}
          {/*  size="small"*/}
          {/*  onClick={(e) => {*/}
          {/*    e.preventDefault()*/}
          {/*    setIsOpenAddUserModal(true)*/}
          {/*  }}*/}
          {/*>*/}
          {/*  <IconUserAdd />*/}
          {/*  添加楼管*/}
          {/*</Button>*/}
        </div>
      </div>

      <Form
        form={formRef}
        onSubmit={onSearch}
        layout="inline"
        className={css``}
      >
        <Form.Item field="key" label="搜索">
          <Input
            value={searchValues?.key}
            onChange={(v) => {
              setSearchValues({ ...searchValues, key: v })
            }}
            placeholder="搜索内容"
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
              onSearch(formRef.getFieldsValue() as SearchUserParams)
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
            title: '楼管名称',
            dataIndex: 'userName',
            key: 'username',
            render: (record, row) => (
              <Link
                className={css`
                  color: #000;
                `}
                key={record}
                to={`/homepage/buildingManagementDetails/${row.userId}`}
              >
                {record}
              </Link>
            ),
          },
          {
            title: '管理位置',
            dataIndex: 'buildingId',
            key: 'buildingId',
            render: (buildingId) =>
              buildingId === null ? (
                '未绑定'
              ) : (
                <ConvertNameDisplay id={buildingId} type="building" />
              ),
          },
          // {
          //   title: '管理位置',
          //   dataIndex: 'buildingName',
          //   key: 'buildingName',
          //   render: (name) => <div>{name}</div>,
          // },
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
                  content="是否删除该楼管？"
                  onOk={async () => {
                    await api.deleteSystemUser(record)
                    await refetch()
                  }}
                >
                  <Link to="#">删除</Link>
                </Popconfirm>
                {row.buildingId !== null && (
                  <a
                    href="javascript:void(0)"
                    onClick={() => {
                      setUserId(record)
                      setUserData(row)
                      setUnBindModal(true)
                    }}
                  >
                    解绑
                  </a>
                )}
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
                <Link
                  to="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setIsOpenCallBuildingAdminModal(true)
                    setBuildingId(row.buildingId)
                  }}
                >
                  呼叫
                </Link>
              </Space>
            ),
          },
        ]}
      />
    </div>
  )
}
