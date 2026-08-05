import {
  Breadcrumb,
  Button,
  Form,
  Input,
  Message,
  Select,
  Tabs,
} from '@arco-design/web-react'
import { css } from '@emotion/css'
import {
  RiskActionStatus,
  RiskType,
  SearchElderByRiskBody,
  SearchRiskTypeParams,
} from '../../api/types/elder-risk.ts'
import { useAsyncFn, useDebounce } from 'react-use'
import { useAPI } from '../../hooks/useAPI.ts'
import { RiskStatisticCard } from '../../components/RiskStatisticCard'
import { useQuery } from 'react-query'
import { ElderRiskWarningCard } from '../../components/ElderRiskWarningCard'
import { useEffect, useState } from 'react'
import { IconRefresh } from '@arco-design/web-react/icon'
import { useLocation } from 'react-router-dom'

const Option = Select.Option
const options = [
  { label: '未处理', value: RiskActionStatus.Unhandled },
  { label: '已处理', value: RiskActionStatus.Handled },
]

export default function Workspace() {
  const [formRef] = Form.useForm<SearchElderByRiskBody>()
  const api = useAPI()
  const location = useLocation()
  const globalSearchValue = new URLSearchParams(location.search).get(
    'searchValue',
  )
  useEffect(() => {
    if (globalSearchValue) {
      onSearch({ key: globalSearchValue })
    }
  }, [globalSearchValue])
  const [riskType, setRiskType] = useState<RiskType | null>(RiskType.Detail)
  const params: SearchRiskTypeParams = {
    pageNum: 1,
    pageSize: 1000,
  }
  const { data } = useQuery(
    ['get-Elder-By-Risk-List', riskType, params],
    async () => {
      try {
        const response = await api.getElderByRisk({ riskType, ...params })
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
    },
  )

  const [{ value: searchData }, onSearch] = useAsyncFn(
    async (values: SearchElderByRiskBody) => {
      try {
        const { data } = await api.searchElderByRisk(values)
        setRiskType(null)
        return data.data
      } catch (error) {
        Message.error(error instanceof Error ? error.message : 'Unknown error')
        console.error(error)
      }
    },
  )
  const [searchValues, setSearchValues] =
    useState<SearchElderByRiskBody | null>()

  useDebounce(
    () => {
      searchValues && onSearch(searchValues as SearchElderByRiskBody)
    },
    300,
    [searchValues],
  )
  return (
    <div>
      <Breadcrumb style={{ marginBottom: '20px' }}>
        <Breadcrumb.Item>工作台</Breadcrumb.Item>
      </Breadcrumb>
      <Form form={formRef} layout={'inline'} onSubmit={onSearch}>
        <Form.Item label="关键字" field="key">
          <Input
            value={searchValues?.key}
            onChange={(v) => setSearchValues({ ...searchValues, key: v })}
            placeholder="请输入关键字"
            style={{ width: '200px' }}
            allowClear
          />
        </Form.Item>
        {/*<Form.Item label="房间号" field="roomId">*/}
        {/*  <Input placeholder="请输入房间号" style={{ width: '200px' }} />*/}
        {/*</Form.Item>*/}
        {/*<Form.Item label="楼层" field="floorId">*/}
        {/*  <Input placeholder="请输入楼层号" style={{ width: '200px' }} />*/}
        {/*</Form.Item>*/}
        <Form.Item label="状态" field="status">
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
              onSearch({})
            }}
          >
            <IconRefresh />
            重置
          </Button>
        </Form.Item>
      </Form>

      <Tabs
        activeTab={JSON.stringify(riskType)}
        onChange={(key) => setRiskType(JSON.parse(key))}
        style={{ marginTop: '12px' }}
      >
        <Tabs.TabPane key={RiskType.Detail} title="全部风险" />
        <Tabs.TabPane key={RiskType.High} title="高风险" />
        <Tabs.TabPane key={RiskType.Middle} title="中风险" />
        <Tabs.TabPane key={RiskType.None} title="无风险" />
        <Tabs.TabPane key={null} title="搜索结果" />
      </Tabs>

      <div
        className={css`
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          padding-top: 14px;
        `}
      >
        <RiskStatisticCard />
        {data?.rows.map((row, index) => (
          <ElderRiskWarningCard
            key={`${row.userId}${index}`}
            riskType={row.finalRiskType}
            name={row.nickName}
            userId={row.userId}
            // avatarURL={row.img_link}
            videoList={row.videos}
            dictLabel={row.finalActCn}
            time={row.createTime}
          />
        ))}
        {riskType == null
          ? searchData?.rows.map((row, index) => (
              <ElderRiskWarningCard
                key={`${row.userId}${index}`}
                riskType={row.finalRiskType}
                name={row.nickName}
                userId={row.userId}
              />
            ))
          : null}
      </div>
    </div>
  )
}
