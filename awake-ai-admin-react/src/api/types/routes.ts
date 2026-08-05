export interface RouteData {
  name: string
  path: string
  hidden: boolean
  component: string
  meta: Meta
  redirect?: string
  alwaysShow?: boolean
  children?: RouteData[]
}

export interface Meta {
  title: string
  icon: string
  noCache: boolean
  link?: string | null
}
