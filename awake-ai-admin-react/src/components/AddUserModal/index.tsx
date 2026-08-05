import { FC } from 'react'
import { Button, Form, Input, Modal, Space } from '@arco-design/web-react'
import { css } from '@emotion/css'

export interface AddUserModalProps {
  visible?: boolean
  onClose?: () => void
}

export const AddUserModal: FC<AddUserModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      visible={visible}
      onCancel={onClose}
      footer={null}
      title="添加用户"
      unmountOnExit
      mountOnEnter
    >
      <Form
        onSubmit={(values) => {
          console.log(values)
        }}
      >
        <Form.Item label="姓名" field="name">
          <Input placeholder="请输入姓名" />
        </Form.Item>
        <Form.Item label="性别" field="sex">
          <Input placeholder="请选择性别" />
        </Form.Item>
        <Form.Item label="角色" field="role">
          <Input placeholder="请选择角色" />
        </Form.Item>
        <Form.Item label="联系方式" field="phone">
          <Input placeholder="请输入联系方式" />
        </Form.Item>
        <Form.Item label="生日" field="birthday">
          <Input placeholder="请选择生日" />
        </Form.Item>
        {/*<Form.Item label="电子邮箱" field="email">*/}
        {/*  <Input placeholder="请输入电子邮箱" />*/}
        {/*</Form.Item>*/}
        <Form.Item label="家庭住址" field="address">
          <Input placeholder="请输入家庭住址" />
        </Form.Item>
        <Space
          className={css`
            margin-top: 16px;
            padding: 12px 0;
            display: flex;
            justify-content: end;
          `}
        >
          <Button type="outline" htmlType="button" onClick={onClose}>
            取消
          </Button>
          <Button type="primary" htmlType="submit">
            完成
          </Button>
        </Space>
      </Form>
    </Modal>
  )
}
