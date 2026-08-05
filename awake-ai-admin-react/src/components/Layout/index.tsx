import { useState, type FC, useRef, useEffect } from 'react'
import {
  Layout,
  Menu,
  Card,
  Spin,
  Message,
  Avatar,
  Space,
  Dropdown,
  Button,
  Input,
} from '@arco-design/web-react'
import {
  IconCaretRight,
  IconCaretLeft,
  IconPoweroff,
  IconSearch,
} from '@arco-design/web-react/icon'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { useIsLogged, useLogout } from '../../hooks/useLogin.ts'
import { css } from '@emotion/css'
import { RouteData } from '../../api/types/routes.ts'
import { APIError } from '../../api'
import { useConfigRoute } from '../../hooks/useConfigRoute.ts'
import { useQuery } from 'react-query'
import { useAPI } from '../../hooks/useAPI.ts'
import { atom, useSetAtom } from 'jotai'
import { WorkspaceTabs } from '../WorkspaceTabs'
import { WorkspaceContent } from '../WorkspaceTabs/WorkspaceContent.tsx'
import logo from '../../assets/images/logo.svg'
const MenuItem = Menu.Item
const SubMenu = Menu.SubMenu
const Sider = Layout.Sider
const Header = Layout.Header
const Content = Layout.Content

export const currentRouteAtom = atom<RouteData | null>(null)

export const NavigationSidebar = () => {
  const [collapsed, setCollapsed] = useState(false)
  const { data: routes } = useConfigRoute()
  const navi = useNavigate()
  const { pathname } = useLocation()
  const [openKeys, setOpenKeys] = useState<string[]>(
    routes?.data.map((item) => item.path) ?? [],
  )
  const setCurrentRoute = useSetAtom(currentRouteAtom)
  const routeMapRef = useRef(new Map<string, RouteData>())

  useEffect(() => {
    const route = routeMapRef.current.get(pathname)
    if (route) {
      setCurrentRoute(route)
    }
  }, [pathname, setCurrentRoute])
  const renderMenu = (route: RouteData) => {
    routeMapRef.current.set(route.path, route)
    if (route.alwaysShow === false || route.hidden) return null
    if (route.children) {
      return (
        <SubMenu key={route.path} title={route.meta.title}>
          {route.children.map((subRoute) =>
            renderMenu({
              ...subRoute,
              path: [route.path, subRoute.path].join('/'),
            }),
          )}
        </SubMenu>
      )
    }
    return (
      <MenuItem
        key={route.path}
        {...(route.meta.link
          ? {
              onClick(e: Event) {
                e.preventDefault()
                e.stopPropagation()
                window.open(route.meta.link!)
              },
            }
          : {})}
      >
        {route.meta.title}
      </MenuItem>
    )
  }

  return (
    <Sider
      className={css`
        position: fixed;
        top: 0;
        left: 0;
        height: 100svh;
        display: flex;
        flex-direction: column;
        max-height: 100svh;
        align-items: center;
        justify-content: center;
        z-index: 10;
        .arco-layout-sider-children {
          padding: 20px 0 0;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        ::-webkit-scrollbar {
          width: 12px;
          height: 4px;
        }

        ::-webkit-scrollbar-thumb {
          border: 4px solid transparent;
          background-clip: padding-box;
          border-radius: 7px;
          background-color: var(--color-text-4);
        }

        ::-webkit-scrollbar-thumb:hover {
          background-color: var(--color-text-3);
        }
      `}
      collapsed={collapsed}
      onCollapse={setCollapsed}
      collapsible={false}
      trigger={collapsed ? <IconCaretRight /> : <IconCaretLeft />}
      breakpoint="xl"
    >
      <img src={logo} alt="none" style={{ width: 'auto', height: '40px' }} />
      <div
        className={css`
          width: 100%;
          padding-top: 20px;
          height: calc(100% - 40px);
          display: flex;
          flex-direction: column;
          flex: 1;
          overflow-x: hidden;
          overflow-y: auto;
        `}
      >
        <Menu
          selectedKeys={[pathname]}
          openKeys={openKeys}
          onClickSubMenu={(key) => {
            setOpenKeys((ok) => {
              const set = new Set(ok)
              if (set.has(key)) {
                set.delete(key)
                return Array.from(set)
              }
              set.add(key)
              return Array.from(set)
            })
          }}
          onClickMenuItem={(key) => navi(key)}
        >
          {routes?.data.map(renderMenu)}
        </Menu>
      </div>
    </Sider>
  )
}

dayjs.locale('zh-cn')

export const NavigationHeader = () => {
  const logout = useLogout()
  const { data: time } = useQuery(
    ['time-now'],
    () => dayjs().format('YYYY年M月D日 dddd HH:mm:ss'),
    {
      refetchInterval: 1000,
    },
  )
  const navi = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const api = useAPI()
  const { data: userInfo } = useQuery(['user-info'], async () => {
    const { data } = await api.getInfo()
    return data
  })

  function onMenuItemClick(key: string) {
    if (key === 'logout') {
      logout()
    }
  }
  function onSearch() {
    navi({
      pathname: '/homepage/index',
      search: `searchValue=${searchValue}`,
    })
    setSearchValue('')
  }
  const droplist = (
    <Menu onClickMenuItem={onMenuItemClick} style={{ width: '150px' }}>
      <Menu.Item key="logout">
        <IconPoweroff
          className={css`
            margin-right: 12px;
          `}
        />
        登出
      </Menu.Item>
    </Menu>
  )

  return (
    <Header style={{ padding: '0 24px' }}>
      <Card
        className={css`
          border-radius: 4px;

          > .arco-card-body {
            padding: 20px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
        `}
        bordered={false}
      >
        <div
          className={css`
            display: flex;
            align-items: center;
            width: 50%;
            gap: 20px;
          `}
        >
          <span
            className={css`
              min-width: 210px;
              white-space: nowrap;
            `}
          >
            {time}
          </span>
          <div
            className={css`
              display: flex;
              align-items: center;
              gap: 5px;
            `}
          >
            <span style={{ whiteSpace: 'nowrap' }}>搜索:</span>
            <Input
              placeholder="请输入长辈信息"
              value={searchValue}
              onChange={(v) => setSearchValue(v?.toString())}
              onPressEnter={() => onSearch()}
            ></Input>
            <Button
              type="primary"
              icon={<IconSearch />}
              onClick={() => onSearch()}
            >
              筛选
            </Button>
          </div>
        </div>
        <Dropdown droplist={droplist} trigger="click" position="br">
          <Space style={{ cursor: 'pointer' }}>
            <div
              className={css`
                display: flex;
                flex-direction: column;
                align-items: end;
              `}
            >
              <div
                className={css`
                  font-size: 14px;
                  font-weight: 600;
                `}
              >
                {userInfo?.data.user.nickName}
              </div>
              <div
                className={css`
                  font-size: 12px;
                  opacity: 0.6;
                `}
              >
                {userInfo?.data.user.userName}
              </div>
            </div>
            <Avatar>{userInfo?.data.user.nickName}</Avatar>
          </Space>
        </Dropdown>
      </Card>
    </Header>
  )
}

export const PageOutlet = () => {
  const { pathname } = useLocation()
  const outlet =
    pathname === '/homepage/index' ? <WorkspaceContent /> : <Outlet />

  return (
    <Content>
      <Card
        className={css`
          border-radius: 4px;
          > .arco-card-body {
            padding: 20px;
          }
        `}
        bordered={false}
      >
        {outlet}
      </Card>
    </Content>
  )
}

export const PageLayout: FC = () => {
  const isLogged = useIsLogged()
  const logout = useLogout()

  const { isLoading, error } = useConfigRoute({
    onError(error) {
      if (typeof error === 'string') {
        Message.error(error)
      }
      if (error instanceof Error) {
        Message.error(error.message)
        if (error instanceof APIError && error.code === 401) {
          logout()
        }
      }
    },
  })

  if (!isLogged || error) {
    return <Navigate to="/auth/login" />
  }

  if (isLoading) {
    return (
      <div
        className={css`
          width: 100%;
          height: 100svh;
          display: flex;
          justify-content: center;
          align-items: center;
        `}
      >
        <Spin />
      </div>
    )
  }

  return (
    <Layout style={{ width: '100%', height: 'auto', minHeight: '100svh' }}>
      <NavigationSidebar />
      <Layout
        className={css`
          padding-top: 20px;
          padding-left: 200px;
          width: 100%;
          background-color: var(--color-fill-2);
          display: flex;
          flex-direction: column;
          align-items: center;
        `}
      >
        <div
          className={css`
            width: 100%;
            max-width: 1440px;
            flex: 1;
            display: flex;
            flex-direction: column;
          `}
        >
          <NavigationHeader />
          <WorkspaceTabs />
          <Layout
            className={css`
              padding: 20px 24px;
              flex: 1;
              display: flex;
              flex-direction: column;
            `}
          >
            <PageOutlet />
          </Layout>
        </div>
      </Layout>
    </Layout>
  )
}
