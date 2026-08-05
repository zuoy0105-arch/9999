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
import { usePagination } from '../../hooks/usePagination.ts'
import { Link } from '../../components/Link'
import { useAPI } from '../../hooks/useAPI.ts'
import { useQuery } from 'react-query'
import { CallBuildingAdminModal } from '../../components/CallBuildingAdminModal'
import { useState } from 'react'
import { IconPlusCircle, IconRefresh } from '@arco-design/web-react/icon'
import { BuildingDataRow } from '../../api/types/building.tsx'
import { useAsyncFn, useDebounce } from 'react-use'
import { SystemUserInfoData } from '../../api/types/system-user-info.ts'

export default function Building() {
  const api = useAPI()
  const { pagination, pageNum, pageSize, setTotal, resetPage } = usePagination()
  const [formRef] = Form.useForm<BuildingDataRow>()
  const [searchValues, setSearchValues] =
    useState<Partial<BuildingDataRow> | null>(null)
  const { data, isLoading, refetch } = useQuery(
    ['getBuildingList', pageNum, pageSize],
    async () => {
      try {
        const values = searchValues || {}
        const response = await api.getBuildingList({
          pageNum,
          pageSize,
          ...values,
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

  const [isOpenCallBuildingAdminModal, setIsOpenCallBuildingAdminModal] =
    useState(false)
  const [buildingId, setBuildingId] = useState('')
  const [, onSearch] = useAsyncFn(async (values: Partial<BuildingDataRow>) => {
    resetPage()
    setSearchValues(values)
    await refetch()
  })
  useDebounce(
    () => {
      refetch()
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
      <Breadcrumb style={{ marginBottom: '20px' }}>
        <Breadcrumb.Item>楼栋管理</Breadcrumb.Item>
      </Breadcrumb>
      <div
        className={css`
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        `}
      >
        <Form form={formRef} layout={'inline'} onSubmit={onSearch}>
          <Form.Item field="key">
            <Input.Search
              value={searchValues?.key}
              onChange={(v) => setSearchValues({ ...searchValues, key: v })}
              placeholder="请输入关键字"
              style={{ width: '200px' }}
              allowClear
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
              onClick={() => formRef.resetFields()}
            >
              <IconRefresh />
              重置
            </Button>
          </Form.Item>
        </Form>
        <Link to={`/buildingManagement/addBuilding`}>
          <Button type="primary" size="small">
            <IconPlusCircle />
            添加楼栋
          </Button>
        </Link>
      </div>

      <Table
        data={data?.rows}
        loading={isLoading}
        pagination={pagination}
        showSorterTooltip={false}
        rowKey="id"
        columns={[
          {
            title: '楼栋号',
            dataIndex: 'name',
            key: 'name',
            render: (name, { id }) => (
              <Link
                className={css`
                  color: #000;
                `}
                to={{
                  pathname: `/buildingManagement/editBuilding/${id}`,
                  search: 'isReadonly=1',
                }}
              >
                {name || '-'}
              </Link>
            ),
          },
          {
            title: '楼层数',
            dataIndex: 'floorCount',
            key: 'floorCount',
          },
          {
            title: '房间总数',
            dataIndex: 'roomCount',
            key: 'roomCount',
          },
          {
            title: '楼栋电话',
            dataIndex: 'phone',
            key: 'phone',
          },
          {
            title: '生活管家',
            dataIndex: 'managers',
            key: 'managers',
            ellipsis: true,
            render: (managers) =>
              managers?.reduce(
                (pre: string, cur: SystemUserInfoData) =>
                  pre ? `${pre}，${cur.nickName}` : cur.nickName,
                '',
              ) || '无',
          },

          {
            title: '操作',
            dataIndex: 'id',
            key: 'actions',
            render: (record) => (
              <Space
                className={css`
                  a {
                    color: #ff9900;
                  }
                `}
              >
                <Link to={`/buildingManagement/editBuilding/${record}`}>
                  编辑
                </Link>
                <a
                  onClick={(e) => {
                    e.preventDefault()
                    setIsOpenCallBuildingAdminModal(true)
                    setBuildingId(record)
                  }}
                  style={{ cursor: 'pointer', textDecoration: 'underline' }}
                >
                  联系楼管
                </a>
                <Popconfirm
                  focusLock
                  title="请确认"
                  content={`是否删除该楼栋 ${record}？`}
                  onOk={async () => {
                    await api.saveBuilding({
                      id: record,
                      del: true,
                    })
                    await refetch()
                  }}
                >
                  <a style={{ cursor: 'pointer', textDecoration: 'underline' }}>
                    删除
                  </a>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />
    </div>
  )
}
