import request from '@/utils/request'

// 新增保存楼栋
export function buildingSave(query) {
    return request({
        url: '/biz/building/save/all',
        method: 'post',
        data: query
    })
}
//编辑楼栋
export function buildingUpdate(query) {
    return request({
        url: '/biz/building/update/building',
        method: 'post',
        data: query
    })
}
// // 更新培训班状态
// export function updateClassStatus(query) {
//   return request({
//     url: '/pxbclass/training/finish/updateClassStatus',
//     method: 'put',
//     data: query
//   })
// }