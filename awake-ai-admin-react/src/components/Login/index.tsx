import { FC, useState } from 'react'
import { Button, Card, Form, Input } from '@arco-design/web-react'
import { css } from '@emotion/css'
import { encrypt } from '../../utils/encrypt.ts'
import { useIsLogged, useLogin } from '../../hooks/useLogin.ts'
import { Navigate } from 'react-router-dom'
import Bg from '../../assets/images/login-background.png'

const FormItem = Form.Item

export const LoginPage: FC = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const isLogged = useIsLogged()
  const [{ loading: isLogging }, login] = useLogin()

  if (isLogged) {
    return <Navigate to="/homepage/index" />
  }

  return (
    <div
      className={css({
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        paddingRight: '150px',
        height: '100vh',
        backgroundImage: `url(${Bg})`,
        backgroundSize: 'cover',
      })}
    >
      <div
        className={css`
          display: flex;
          max-width: 1440px;
          width: 100%;
          justify-content: flex-end;
          padding: 0 20px;
        `}
      >
        <Card
          className={css`
            width: 400px;
            padding: 50px 27px;
          `}
        >
          <Form
            autoComplete="off"
            wrapperCol={{ span: 24 }}
            onSubmit={({ username, password }) => {
              login({ password: encrypt(password), username })
            }}
          >
            <h3
              className={css`
                margin: 0 auto 10px auto;
                text-align: center;
                font-size: 28px;
                font-weight: 400;
                color: rgb(var(--primary-6));
              `}
            >
              欢迎登录
            </h3>
            <h3
              className={css`
                margin: 0 auto 40px auto;
                text-align: center;
                font-size: 18px;
                font-weight: 400;
                color: rgb(var(--primary-6));
              `}
            >
              AWAKE AI 管理系统
            </h3>
            <FormItem field="username">
              <Input
                name="username"
                placeholder="账号"
                value={username}
                onChange={(e) => {
                  setUsername(e)
                }}
              />
            </FormItem>
            <FormItem field="password">
              <Input
                name="password"
                placeholder="密码"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e)
                }}
              />
            </FormItem>
            <FormItem
              className={css`
                width: 100%;
              `}
            >
              <Button
                htmlType="submit"
                className={css`
                  margin-top: 70px;
                  width: 100%;
                `}
                disabled={!username || !password}
                type="primary"
                loading={isLogging}
              >
                登录
              </Button>
            </FormItem>
          </Form>
        </Card>
      </div>
    </div>
  )
}

export default LoginPage
