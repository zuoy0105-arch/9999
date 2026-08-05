import { css } from '@emotion/css'
import {
  Breadcrumb,
  Button,
  Form,
  Input,
  Message,
  Select,
  Table,
  Tag,
  Typography,
} from '@arco-design/web-react'
import { useQuery } from 'react-query'
import { usePagination } from '../../hooks/usePagination.ts'
import {
  FinalRiskType,
  RiskType,
  SearchElderByRiskBody,
  SearchRiskTypeParams,
} from '../../api/types/elder-risk.ts'
import { useAPI } from '../../hooks/useAPI.ts'
import { useState } from 'react'
import { CallBuildingAdminModal } from '../../components/CallBuildingAdminModal'
import { Link } from '../../components/Link'
import { IconRefresh } from '@arco-design/web-react/icon'
import dayjs from 'dayjs'
import { useAsyncFn, useDebounce } from 'react-use'
import { ViewVideoRecordModal } from '../../components/ViewVideoRecordModal'
import { CameraColorMap, CameraTextMap } from '../../hooks/useCameraStatus.ts'
import { CameraStatus } from '../../api/types/camera.ts'

const Option = Select.Option
const options = [
  { label: '全部', value: RiskType.HighAndMiddle },
  { label: '高风险', value: RiskType.High },
  { label: '中风险', value: RiskType.Middle },
  { label: '无风险', value: RiskType.None },
]

export default function Risk() {
  const api = useAPI()
  const { pagination, pageNum, pageSize, setTotal } = usePagination()
  const [formRef] = Form.useForm<SearchRiskTypeParams>()
  const [riskType, setRiskType] = useState<RiskType | null>(
    RiskType.HighAndMiddle,
  )
  const [isOpenViewVideoRecordModal, setIsViewVideoRecordModal] =
    useState(false)
  const { data, isLoading } = useQuery(
    ['get-risk-list', riskType, pageNum, pageSize],
    async () => {
      try {
        const response = await api.getElderByRisk({
          riskType,
          pageSize,
          pageNum,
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
      enabled: riskType != null,
      onSuccess: (data) => {
        setTotal(data?.total || 0)
      },
    },
  )
  const [searchValues, setSearchValues] =
    useState<SearchElderByRiskBody | null>()
  const [isOpenCallBuildingAdminModal, setIsOpenCallBuildingAdminModal] =
    useState(false)
  const [buildingId, setBuildingId] = useState('')
  const [{ value: searchData }, onSearch] = useAsyncFn(
    async (values: SearchElderByRiskBody) => {
      try {
        const { data } = await api.searchElderByRisk(values)
        setRiskType(null)
        setTotal(data.data.total || 0)
        return data.data.rows
      } catch (error) {
        Message.error(error instanceof Error ? error.message : 'Unknown error')
        console.error(error)
      }
    },
  )
  useDebounce(
    () => {
      if (searchValues) {
        onSearch(searchValues)
      }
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
      <ViewVideoRecordModal
        visible={isOpenViewVideoRecordModal}
        onClose={() => setIsViewVideoRecordModal(false)}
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
          <Breadcrumb.Item>风险管理</Breadcrumb.Item>
        </Breadcrumb>
      </div>

      <Form form={formRef} layout="inline" className={css``}>
        <Form.Item label="关键字" field="key">
          <Input
            value={searchValues?.key}
            onChange={(v) => setSearchValues({ key: v })}
            placeholder="请输入关键字"
            style={{ width: '200px' }}
            allowClear
          />
        </Form.Item>
        <Form.Item field="riskType" label="风险等级">
          <Select
            onChange={(value) => setRiskType(value)}
            placeholder="请选择"
            allowClear
            style={{ width: '200px' }}
          >
            {options.map((option) => (
              <Option key={option.value} value={option.value}>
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
          {/*  onClick={async () => {*/}
          {/*    const values = await formRef.validate()*/}
          {/*    setRiskType(values.riskType || RiskType.HighAndMiddle)*/}
          {/*  }}*/}
          {/*>*/}
          {/*  <IconSearch />*/}
          {/*  筛选*/}
          {/*</Button>*/}
          <Button
            type="outline"
            htmlType="button"
            onClick={() => {
              formRef.resetFields()
              setRiskType(RiskType.HighAndMiddle)
              setSearchValues(null)
            }}
          >
            <IconRefresh />
            重置
          </Button>
        </Form.Item>
      </Form>

      <Table
        data={searchValues ? searchData : data?.rows}
        loading={isLoading}
        className={css`
          margin-top: 16px;
        `}
        pagination={pagination}
        rowKey="userId"
        columns={[
          {
            title: '姓名',
            dataIndex: 'nickName',
            key: 'nickName',
          },
          {
            title: '生活管家',
            dataIndex: 'managers',
            key: 'managers',
            render: (managers) => managers?.[0]?.nickName || '无',
          },
          {
            title: '摄像头情况',
            dataIndex: 'cameraStatus',
            key: 'cameraStatus',
            render: (record: CameraStatus) => {
              return (
                <Typography.Text style={{ color: CameraColorMap[record] }}>
                  {CameraTextMap[record]}
                </Typography.Text>
              )
            },
          },
          {
            title: '位置',
            dataIndex: 'roomId',
            key: 'roomId',
            render: (_, row) => (
              <div>
                {row.buildingName}-{row.floorName}-{row.roomName}
              </div>
            ),
          },
          {
            title: '风险等级',
            dataIndex: 'finalRiskType',
            key: 'finalRiskType',
            render: (riskType) => (
              <Tag
                color={
                  riskType === FinalRiskType.High
                    ? 'red'
                    : riskType === FinalRiskType.RiskMid
                      ? 'orange'
                      : 'green'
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
            title: '警报时间',
            dataIndex: 'startTime',
            key: 'startTime',
            render: (startTime) => (
              <span>
                {startTime
                  ? dayjs(startTime).format('YYYY-MM-DD HH:mm:ss')
                  : ''}
              </span>
            ),
          },
          {
            title: '警报内容',
            dataIndex: 'finalActCn',
            key: 'finalActCn',
          },
          {
            title: '处理情况',
            dataIndex: 'dealStatus',
            key: 'dealStatus',
            render: (record) => (
              <Typography.Text
                style={{ color: record === 0 ? 'red' : 'black' }}
              >
                {record === 0 ? '未处理' : '处理完成'}
              </Typography.Text>
            ),
          },
          {
            title: '操作',
            dataIndex: 'buildingId',
            key: 'buildingId',
            width: 180,
            render: (record, rowData) => (
              <div
                className={css`
                  display: flex;
                  gap: 10px;
                `}
              >
                {rowData.finalRiskType === FinalRiskType.High && (
                  <a
                    href="#"
                    className={css`
                      color: #ff9900;
                    `}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setIsViewVideoRecordModal(true)
                    }}
                  >
                    查看回放
                  </a>
                )}
                <Link
                  className={css`
                    color: #ff9900;
                  `}
                  to="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setIsOpenCallBuildingAdminModal(true)
                    setBuildingId(record)
                  }}
                >
                  联系楼管
                </Link>
              </div>
            ),
          },
        ]}
      />
    </div>
  )
}
