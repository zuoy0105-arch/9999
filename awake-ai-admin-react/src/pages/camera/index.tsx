import { css } from '@emotion/css'
import {
  Breadcrumb,
  Button,
  Form,
  Input,
  Message,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
} from '@arco-design/web-react'
import { useState } from 'react'
import { usePagination } from '../../hooks/usePagination.ts'
import { CameraInfoModal } from '../../components/CameraInfoModal'
import { useAPI } from '../../hooks/useAPI.ts'
import { useQuery } from 'react-query'
import { CameraStatus, SearchCameraListParams } from '../../api/types/camera.ts'
import { useAsyncFn, useDebounce } from 'react-use'
import { Link } from '../../components/Link'
import { IconPlusCircle, IconRefresh } from '@arco-design/web-react/icon'
import { CameraColorMap, CameraTextMap } from '../../hooks/useCameraStatus.ts'

const Option = Select.Option
const options = [
  { label: '正常', value: CameraStatus.normal },
  { label: '异常', value: CameraStatus.abnormal },
]

export default function Camera() {
  const api = useAPI()
  const [formRef] = Form.useForm<SearchCameraListParams>()
  const { pagination, pageNum, pageSize, setTotal, resetPage } = usePagination()

  const [cameraId, setCameraId] = useState<number>()
  const [isOpenAddCameraModal, setIsOpenAddCameraModal] = useState(false)
  const [isOpenCameraInfoModal, setIsOpenCameraInfoModal] = useState(false)
  const [searchValues, setSearchValues] =
    useState<SearchCameraListParams | null>(null)

  const { data, isLoading, refetch } = useQuery(
    ['getCameraList', pageNum, pageSize],
    async () => {
      try {
        const values = searchValues || {}
        const response = await api.getCameraList({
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

  const [, onSearch] = useAsyncFn(async (values: SearchCameraListParams) => {
    resetPage()
    setSearchValues(values)
    await refetch()
  })

  // const [isOpenCallBuildingAdminModal, setIsOpenCallBuildingAdminModal] =
  //   useState(false)
  // const [buildingId, setBuildingId] = useState(0)
  useDebounce(
    () => {
      onSearch(searchValues as SearchCameraListParams)
    },
    300,
    [searchValues],
  )
  return (
    <div>
      {/*<CallBuildingAdminModal*/}
      {/*  visible={isOpenCallBuildingAdminModal}*/}
      {/*  onClose={() => setIsOpenCallBuildingAdminModal(false)}*/}
      {/*  buildingId={buildingId}*/}
      {/*/>*/}

      <CameraInfoModal
        title="添加摄像头"
        visible={isOpenAddCameraModal}
        onClose={() => {
          setIsOpenAddCameraModal(false)
        }}
        onSuccess={async () => {
          setIsOpenAddCameraModal(false)
          Message.success('添加摄像头成功')
          await refetch()
        }}
      />
      <CameraInfoModal
        title="编辑摄像头"
        visible={isOpenCameraInfoModal}
        isEdit={true}
        cameraId={cameraId}
        onClose={() => {
          setIsOpenCameraInfoModal(false)
        }}
        onSuccess={async () => {
          setIsOpenCameraInfoModal(false)
          Message.success('编辑摄像头成功')
          await refetch()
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
          <Breadcrumb.Item>摄像头管理</Breadcrumb.Item>
        </Breadcrumb>
        <Button
          type="primary"
          size="small"
          onClick={(e) => {
            e.preventDefault()
            setIsOpenAddCameraModal(true)
          }}
        >
          <IconPlusCircle />
          添加摄像头
        </Button>
      </div>

      <Form
        form={formRef}
        onSubmit={onSearch}
        layout="inline"
        className={css``}
      >
        <Form.Item field="key" label="关键字">
          <Input
            value={searchValues?.key}
            onChange={(v) => setSearchValues({ ...searchValues, key: v })}
            placeholder="请输入"
            style={{ width: '200px' }}
          />
        </Form.Item>
        <Form.Item field="status" label="状态" wrapperCol={{ span: 14 }}>
          <Select
            onChange={(v) => setSearchValues({ ...searchValues, status: v })}
            placeholder="请选择"
            allowClear
            style={{ width: '200px' }}
          >
            {options.map((option, index) => (
              <Option key={index} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item>
          {/*<Button*/}
          {/*  type="primary"*/}
          {/*  htmlType="submit"*/}
          {/*  style={{ marginRight: '12px' }}*/}
          {/*  loading={isSearching}*/}
          {/*>*/}
          {/*  <IconSearch />*/}
          {/*  筛选*/}
          {/*</Button>*/}
          <Button
            type="outline"
            htmlType="button"
            onClick={() => {
              formRef.resetFields()
              onSearch(formRef.getFieldsValue() as SearchCameraListParams)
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
        className={css`
          margin-top: 16px;
        `}
        rowKey="id"
        pagination={pagination}
        columns={[
          {
            title: '摄像头名称',
            dataIndex: 'camera_name',
            key: 'camera_name',
          },
          {
            title: '摄像头IP',
            dataIndex: 'ip',
            key: 'ip',
          },
          {
            title: '在线状态',
            dataIndex: 'status',
            key: 'status',
            render: (record: CameraStatus) => (
              <Tag color={CameraColorMap[record]}>{CameraTextMap[record]}</Tag>
            ),
          },
          {
            title: '绑定位置',
            dataIndex: 'building_name',
            key: 'building_name',
            render: (buildingName, rowData) => {
              const { room_name, floor_name } = rowData
              if (!buildingName) return '未绑定'
              return `${buildingName}-${floor_name}-${room_name}`
            },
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
                <Popconfirm
                  focusLock
                  title="请确认"
                  content="是否删除该摄像头？"
                  onOk={async () => {
                    await api.deleteCamera(record)
                    await refetch()
                  }}
                >
                  <Link to="#">删除</Link>
                </Popconfirm>
                <Link
                  to="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setCameraId(record)
                    setIsOpenCameraInfoModal(true)
                  }}
                >
                  编辑
                </Link>
                {/*{rowData.status === 0 && (*/}
                {/*  <Link*/}
                {/*    className={css`*/}
                {/*      color: #ff9900;*/}
                {/*    `}*/}
                {/*    to="#"*/}
                {/*    onClick={(e) => {*/}
                {/*      e.preventDefault()*/}
                {/*      setIsOpenCallBuildingAdminModal(true)*/}
                {/*      setBuildingId(rowData.id)*/}
                {/*    }}*/}
                {/*  >*/}
                {/*    联系楼管*/}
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
