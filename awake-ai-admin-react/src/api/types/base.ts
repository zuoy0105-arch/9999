export interface BaseResponse<T> {
  data: T
  msg: string
  code: number
}
