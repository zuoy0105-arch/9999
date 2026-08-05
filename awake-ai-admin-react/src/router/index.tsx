import {
  createBrowserRouter,
  Navigate,
  RouteObject,
  RouterProvider,
} from 'react-router-dom'
import { PageLayout } from '../components/Layout'
import LoginPage from '../components/Login'
import SystemUser from '../pages/system/user.tsx'
import SystemRole from '../pages/system/role.tsx'
import Workspace from '../pages/homepage/workspace.tsx'
import Camera from '../pages/camera'
import Building from '../pages/building'
import Risk from '../pages/risk'
import ElderManagement from '../pages/homepage/elderManagement.tsx'
import BuildingManagement from '../pages/homepage/buildingManagement.tsx'
import UserManagement from '../pages/homepage/userManagement.tsx'
import ElderDetails from '../pages/homepage/elderDetails.tsx'
import ElderReport from '../pages/homepage/elderReport.tsx'
import BuildingManagementDetails from '../pages/homepage/buildingManagementDetails.tsx'
import UserManagementDetails from '../pages/homepage/userManagementDetails.tsx'
import EditBuilding from '../pages/building/editBuilding.tsx'

export const routes: RouteObject[] = [
  {
    path: '/auth',
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
    ],
  },
  {
    path: '/',
    element: <PageLayout />,
    children: [
      {
        path: 'system',
        children: [
          {
            path: 'user',
            element: <SystemUser />,
          },
          {
            path: 'role',
            element: <SystemRole />,
          },
        ],
      },
      {
        path: 'homepage',
        children: [
          {
            path: 'index',
            element: <Workspace />,
          },
          {
            path: 'seniorReport/:userId',
            element: <ElderReport />,
          },
          {
            path: 'seniorManagement',
            element: <ElderManagement />,
          },
          {
            path: 'seniorDetails/:userId',
            element: <ElderDetails />,
          },
          {
            path: 'buildingManagement',
            element: <BuildingManagement />,
          },
          {
            path: 'buildingManagementDetails/:userId',
            element: <BuildingManagementDetails />,
          },
          {
            path: 'userList',
            element: <UserManagement />,
          },
          {
            path: 'userDetails/:userId',
            element: <UserManagementDetails />,
          },
        ],
      },
      {
        path: 'cameraManagement',
        children: [
          {
            path: 'index',
            element: <Camera />,
          },
        ],
      },
      {
        path: 'buildingManagement',
        children: [
          {
            path: 'index',
            element: <Building />,
          },
          {
            path: 'addBuilding',
            element: <EditBuilding />,
          },
          {
            path: 'editBuilding/:id',
            element: <EditBuilding />,
          },
        ],
      },
      {
        path: 'riskManagement',
        children: [
          {
            path: 'index',
            element: <Risk />,
          },
        ],
      },
      {
        path: '/',
        element: <Navigate to="/homepage/index" />,
      },
      {
        path: '*',
        element: <div>*</div>,
      },
    ],
  },
]

const router = createBrowserRouter(routes)

export const Router = () => {
  return <RouterProvider router={router} />
}
