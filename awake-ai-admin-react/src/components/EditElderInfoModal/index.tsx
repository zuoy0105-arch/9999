import {
  Button,
  DatePicker,
  Form,
  Input,
  Message,
  Modal,
  Select,
  Space,
} from '@arco-design/web-react'
import { css } from '@emotion/css'
import { FC, useMemo } from 'react'
import { Role, Sex } from '../../api/types/system-user.ts'
import { SystemUserInfoData } from '../../api/types/system-user-info.ts'
import { useMutation, useQuery } from 'react-query'
import { SearchBuildingParams } from '../../api/types/building.tsx'
import { useAPI } from '../../hooks/useAPI.ts'
import { encrypt } from '../../utils/encrypt.ts'
// import { FinalRiskType } from '../../api/types/elder-risk.ts'

// const riskTypeList = [
//   {
//     label: '高风险',
//     value: FinalRiskType.High,
//   },
//   {
//     label: '中风险',
//     value: FinalRiskType.RiskMid,
//   },
//   {
//     label: '无风险',
//     value: FinalRiskType.RiskNone,
//   },
// ]

export interface EditElderInfoModalProps {
  visible?: boolean
  onClose?: () => void
  onSuccess?: () => void
  title?: string
  defaultData?: SystemUserInfoData
  isEdit?: boolean
}

export const EditElderInfoModal: FC<EditElderInfoModalProps> = ({
  visible,
  onClose,
  title,
  onSuccess,
  isEdit,
  defaultData,
}) => {
  const api = useAPI()
  const [formRef] = Form.useForm()
  const selectedBuildingId = Form.useWatch('buildingId', formRef)
  const selectedFloorId = Form.useWatch('floorId', formRef)
  const buildingListParams: SearchBuildingParams = {
    pageNum: 1,
    pageSize: 1000,
  }
  const { data: buildingList } = useQuery(
    ['query-building-list', buildingListParams],
    async () => {
      const response = await api.getBuildingList(buildingListParams)
      if (!response.data.data) {
        throw new Error('No Data')
      }
      return response.data.data
    },
  )

  const { data: buildingInfo } = useQuery(
    ['query-building-info', selectedBuildingId],
    async () => {
      const response = await api.getBuildingInfoById(selectedBuildingId)
      if (!response.data.data) {
        throw new Error('No Data')
      }
      return response.data.data
    },
    {
      enabled: selectedBuildingId !== undefined,
    },
  )

  const rooms = useMemo(() => {
    const floor = buildingInfo?.floors?.find(
      (floor) => floor.id === selectedFloorId,
    )
    if (!floor) return []
    return floor.rooms
  }, [buildingInfo?.floors, selectedFloorId])

  const submitForm = useMutation(async () => {
    try {
      const values = await formRef.validate()
      values.nickName = values.userName
      values.roleIds = [Role.ElderUser]
      values.password = encrypt('123456')
      if (isEdit) {
        values.userId = defaultData?.userId
        await api.updateSystemUser(values)
      } else {
        await api.createSystemUser(values)
      }
      if (onSuccess) onSuccess()
      formRef.resetFields()
      Message.success('操作成功')
    } catch (error) {
      if (error instanceof Error) {
        Message.error(error.message)
      } else {
        Message.error('操作失败，请稍后重试')
      }
    }
  })

  return (
    <Modal
      title={title ? title : '编辑长辈信息'}
      footer={null}
      visible={visible}
      onCancel={() => {
        formRef.resetFields()
        onClose?.()
      }}
    >
      <Form form={formRef} initialValues={defaultData ? defaultData : []}>
        <Form.Item
          label="姓名"
          field="userName"
          rules={[
            {
              required: true,
              message: '姓名不得为空',
            },
          ]}
        >
          <Input placeholder="请输入姓名" />
        </Form.Item>
        <Form.Item
          label="性别"
          field="sex"
          rules={[
            {
              required: true,
              message: '请选择性别',
            },
          ]}
        >
          <Select placeholder="请选择性别">
            <Select.Option value={Sex.Man}>男</Select.Option>
            <Select.Option value={Sex.Woman}>女</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          label="生日"
          field="birth"
          rules={[
            {
              required: false,
              message: '请选择生日',
            },
          ]}
        >
          <DatePicker placeholder="请选择生日" style={{ width: '380px' }} />
        </Form.Item>

        <Form.Item
          label="楼栋"
          field="buildingId"
          rules={[
            {
              required: true,
              message: '楼栋不得为空',
            },
          ]}
        >
          <Select
            allowClear
            placeholder="请选择楼栋"
            options={buildingList?.rows.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
            onChange={async (value) => {
              await api.getBuildingInfoById(value!)
              formRef.setFieldsValue({ floorId: undefined, roomId: undefined })
            }}
          />
        </Form.Item>
        <Form.Item
          label="楼层"
          field="floorId"
          rules={[
            {
              required: true,
              message: '楼层不得为空',
            },
          ]}
        >
          <Select
            allowClear
            placeholder="请选择楼层"
            disabled={!selectedBuildingId}
            options={buildingInfo?.floors?.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </Form.Item>
        <Form.Item
          label="房间号"
          field="roomId"
          rules={[
            {
              required: true,
              message: '房间不得为空',
            },
          ]}
        >
          <Select
            allowClear
            placeholder="请选择房间号"
            disabled={!selectedFloorId}
            options={rooms?.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </Form.Item>
        {/*后端算法判断*/}
        {/*<Form.Item*/}
        {/*  label="风险等级"*/}
        {/*  field="riskType"*/}
        {/*  rules={[*/}
        {/*    {*/}
        {/*      required: true,*/}
        {/*      message: '风险等级不得为空',*/}
        {/*    },*/}
        {/*  ]}*/}
        {/*>*/}
        {/*  <Select*/}
        {/*    placeholder="请选择风险等级"*/}
        {/*    options={riskTypeList.map((item) => ({*/}
        {/*      label: item.label,*/}
        {/*      value: item.value,*/}
        {/*    }))}*/}
        {/*  />*/}
        {/*</Form.Item>*/}

        <Form.Item
          label="联系方式"
          field="phonenumber"
          rules={[
            {
              required: true,
              message: '联系方式不得为空',
            },
          ]}
        >
          <Input placeholder="请输入联系方式" />
        </Form.Item>
        {/*<Form.Item*/}
        {/*  label="电子邮箱"*/}
        {/*  field="email"*/}
        {/*  rules={[*/}
        {/*    {*/}
        {/*      required: true,*/}
        {/*      message: '电子邮箱不得为空',*/}
        {/*    },*/}
        {/*  ]}*/}
        {/*>*/}
        {/*  <Input placeholder="请输入电子邮箱" />*/}
        {/*</Form.Item>*/}
        <Form.Item label="家庭地址" field="address">
          <Input.TextArea placeholder="请输入家庭住址" />
        </Form.Item>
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
            htmlType="button"
            onClick={() => {
              formRef.resetFields()
              onClose?.()
            }}
          >
            取消
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={submitForm.isLoading}
            onClick={() => submitForm.mutateAsync()}
          >
            完成
          </Button>
        </Space>
      </Form>
    </Modal>
  )
}
