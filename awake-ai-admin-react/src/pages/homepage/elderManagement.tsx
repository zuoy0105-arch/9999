import { css } from '@emotion/css'
import {
  Breadcrumb,
  Button,
  Form,
  Input,
  Message,
  Modal,
  Tabs,
} from '@arco-design/web-react'
import {
  RiskType,
  SearchElderByRiskBody,
  SearchRiskTypeParams,
} from '../../api/types/elder-risk.ts'
import { useQuery } from 'react-query'
import { useState } from 'react'
import { useAPI } from '../../hooks/useAPI.ts'
import { ElderManageCard } from '../../components/ElderManageCard'
import { useAsyncFn, useDebounce } from 'react-use'
import { ElderRiskWarningCard } from '../../components/ElderRiskWarningCard'
import { IconRefresh, IconUserGroup } from '@arco-design/web-react/icon'
import { BindElderAndRoomModal } from '../../components/BindElderAndRoomModal'
import { BuildingAdminModal } from '../../components/BuildingAdminModal'
import { useNavigate } from '../../hooks/useNavigate.ts'
enum ElderOrBuilding {
  elder = 'elder',
  building = 'building',
}
export default function ElderManagement() {
  const api = useAPI()
  const [formRef] = Form.useForm<SearchElderByRiskBody>()
  const [riskType, setRiskType] = useState<RiskType | null>(RiskType.Detail)
  const params: SearchRiskTypeParams = {
    pageNum: 1,
    pageSize: 1000,
  }
  const { data, refetch } = useQuery(
    ['getElderList', riskType, params],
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
  const [searchForm, setSearchForm] = useState<SearchElderByRiskBody | null>(
    null,
  )

  const [{ value: searchData }, onSearch] = useAsyncFn(
    async (values: SearchElderByRiskBody) => {
      try {
        const { data } = await api.searchElderByRisk(values)
        setRiskType(null)
        return data.data
      } catch (error) {
        Message.error(error instanceof Error ? error.message : 'Unknown error')
      }
    },
  )
  useDebounce(
    () => {
      searchForm && onSearch(searchForm)
    },
    300,
    [searchForm],
  )
  const navi = useNavigate()
  const [isOpenAddElderAndRoomModal, setIsOpenElderAndRoomModal] =
    useState(false)
  const [isOpenAddElderModal, setIsOpenElderModal] = useState(false)
  const [isOpenQuestionModal, setIsOpenQuestionModal] = useState(false)
  const [addElderOrBuilding, setAddElderOrBuilding] = useState<ElderOrBuilding>(
    ElderOrBuilding.elder,
  )
  return (
    <div>
      <BindElderAndRoomModal
        visible={isOpenAddElderAndRoomModal}
        onClose={() => setIsOpenElderAndRoomModal(false)}
        onSuccess={async () => {
          setIsOpenElderAndRoomModal(false)
          await refetch()
        }}
        onAddElder={() => {
          setAddElderOrBuilding(ElderOrBuilding.elder)
          setIsOpenQuestionModal(true)
        }}
        onAddBuilding={() => {
          setAddElderOrBuilding(ElderOrBuilding.building)
          setIsOpenQuestionModal(true)
        }}
        title="绑定长辈与房间"
      />
      <Modal
        title={
          addElderOrBuilding === ElderOrBuilding.elder
            ? '用户不存在!'
            : '楼栋不存在'
        }
        visible={isOpenQuestionModal}
        onOk={() => {
          if (addElderOrBuilding === ElderOrBuilding.elder) {
            setIsOpenElderModal(true)
          } else {
            navi('/buildingManagement/addBuilding')
          }
        }}
        onCancel={() => setIsOpenQuestionModal(false)}
        autoFocus={false}
        focusLock={true}
      >
        <p>
          {addElderOrBuilding === ElderOrBuilding.elder
            ? '是否要添加新用户?'
            : '是否要添加新楼栋?'}
        </p>
      </Modal>
      <BuildingAdminModal
        visible={isOpenAddElderModal}
        onClose={() => {
          setIsOpenQuestionModal(false)
          setIsOpenElderModal(false)
        }}
        title="添加用户信息"
        onSuccess={() => {
          setIsOpenQuestionModal(false)
          setIsOpenElderModal(false)
        }}
      />
      <div
        className={css`
          display: flex;
          justify-content: space-between;
          align-items: center;
        `}
      >
        <Breadcrumb style={{ marginBottom: '20px' }}>
          <Breadcrumb.Item>长辈管理</Breadcrumb.Item>
        </Breadcrumb>

        <Button
          type="primary"
          size="small"
          onClick={(e) => {
            e.preventDefault()
            setIsOpenElderAndRoomModal(true)
          }}
        >
          <IconUserGroup /> 长辈管理
        </Button>
      </div>
      <Form form={formRef} layout="inline" onSubmit={onSearch}>
        <Form.Item label="关键字" field="key">
          <Input
            value={searchForm?.key}
            onChange={(v) => setSearchForm({ ...searchForm, key: v })}
            placeholder="请输入关键字"
            style={{ width: '200px' }}
          />
        </Form.Item>
        {/*<Form.Item label="房间号" field="roomName">*/}
        {/*  <Input*/}
        {/*    value={searchForm?.roomName}*/}
        {/*    onChange={(v) => setSearchForm({ ...searchForm, key: v })}*/}
        {/*    placeholder="请输入房间号"*/}
        {/*    style={{ width: '200px' }}*/}
        {/*  />*/}
        {/*</Form.Item>*/}
        {/*<Button*/}
        {/*  type="primary"*/}
        {/*  htmlType="submit"*/}
        {/*  loading={isSearching}*/}
        {/*  className={css`*/}
        {/*    margin-right: 10px;*/}
        {/*  `}*/}
        {/*>*/}
        {/*  <IconSearch />*/}
        {/*  筛选*/}
        {/*</Button>*/}
        <Button
          type="outline"
          htmlType="button"
          onClick={() => {
            formRef.resetFields()
          }}
        >
          <IconRefresh />
          重置
        </Button>
      </Form>

      <Tabs
        activeTab={JSON.stringify(riskType)}
        onChange={(key) => setRiskType(JSON.parse(key))}
        className={css`
          margin-top: 12px;
        `}
      >
        <Tabs.TabPane key={RiskType.Detail} title="全部风险" />
        <Tabs.TabPane title="高风险长辈" key={RiskType.High} />
        <Tabs.TabPane title="中风险长辈" key={RiskType.Middle} />
        <Tabs.TabPane title="无风险长辈" key={RiskType.None} />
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
        {data?.rows.map((row, index) => (
          <ElderManageCard
            key={`${row.userId}${index}`}
            riskType={row.finalRiskType}
            userId={row.userId}
            roomName={`${row.buildingName}-${row.floorName}-${row.roomName}`}
            name={row.nickName}
            adminName={row.managers ? row.managers[0].nickName : ''}
            cameraStatus={row.cameraStatus}
            // avatarURL={row.img_link}
          />
        ))}
        {riskType == null
          ? searchData?.rows.map((row) => (
              <ElderRiskWarningCard
                key={`${row.buildingId}`}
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
