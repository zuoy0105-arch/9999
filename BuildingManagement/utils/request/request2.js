import config from '@/config2.js'
import storage from '@/utils/storage'
import store from '@/store/index.js'
const request = async function(args) {
    let header = {
        'X-Requested-With': args.header && args.header['X-Requested-With'] ?
            args.header['X-Requested-With'] : 'XMLHttpRequest',
    }
    if (!args.ignoreLogin) {
        let token = uni.getStorageSync('token');
        if (token) header.Authorization = 'Bearer ' + token
    }
    let shop = storage.get(`user_my_shop`) || {}
    if (shop.id) header.shopId = shop.id

    const data = {
        ...args.data,
    }

    const [error, response] = await uni.request({
        url: `${args.baseURL || config.api.baseURL}${args.url}`,
        method: args.method || 'get',
        data,
        dataType: 'json',
        header,
    })

    if (error) {
        uni.hideLoading();
        const msg = {
            code: 400,
            message: error.errMsg,
            data: error,
        }
        if (!args.hideToast) {
            store.commit('errorTextFun', msg.message)
                // handleCommonError(msg)
        }
        return Promise.reject(msg)
    } else {
        uni.hideLoading();
        return handleCommonResponse(response, args)
    }
}

/**
 * 弹出错误
 * @param {} msg 
 */
const handleCommonError = (msg) => {
    uni.showToast({
        icon: 'none',
        title: msg.message || '请求失败',
        duration: 6000
    })
}

const handleCommonData = (data, args) => {
    if (data) {
        const { code, message } = data
        switch (code) {
            case 200:
                return Promise.resolve(data)
            case 401:
                // handleCommonError({
                //         code: 401,
                //         message: message,
                //     })

                store.commit('errorTextFun', message)
                    // 清除token
                storage.del('user_login_info')
                uni.removeStorageSync('token');
                uni.reLaunch({ url: '/pages/logo/load' });
                return Promise.reject(data)
            default:
                if (!args.hideToast) {
                    store.commit('errorTextFun', message)
                        // handleCommonError({
                        //     message: '请求失败',
                        //     ...data,
                        // })
                }
                return Promise.reject(data)
        }
    } else {
        if (!args.hideToast) {
            store.commit('errorTextFun', '数据不存在')
                // handleCommonError({
                //     code: 500,
                //     message: '数据不存在',
                // })
        }
        return Promise.reject({
            code: 500,
            message: '数据不存在',
        })
    }
}

/**
 * 对请求响应的通用处理
 * @param {Object} response
 * @param {Object} args
 */
const handleCommonResponse = (response, args, directReturn = false) => {
    let msg = {
        code: 500,
        message: '请求失败',
        data: response,
    }

    switch (response.statusCode) {
        case 200:
            if (directReturn) {
                return Promise.resolve({ code: 200, message: '上传成功' })
            } else {
                return handleCommonData(response.data, args)
            }
        case 403:
            return handleCommonData(response.data, args)
        case 404:
            msg = {
                code: 404,
                message: '资源获取不到',
                data: response,
            }
            break
        case 500:
            msg = {
                code: 500,
                message: '服务器内部错误',
                data: response,
            }
            break
        case 503:
            msg = {
                code: 503,
                message: '服务不可用',
                data: response,
            }
            break
        case 504:
            msg = {
                code: 504,
                message: '网关超时',
                data: response,
            }
            break
        case 400:
            msg = {
                code: 400,
                message: response.data.message || '服务器不理解请求的语法',
                data: response,
            }
            break
        case 405:
            msg = {
                code: 405,
                message: '方法禁用',
                data: response,
            }
            break
        case 406:
            msg = {
                code: 406,
                message: '无法使用请求的内容特性响应请求的网页',
                data: response,
            }
            break
        case 407:
            msg = {
                code: 407,
                message: '需要代理授权',
                data: response,
            }
            break
        case 408:
            msg = {
                code: 408,
                message: '请求超时',
                data: response,
            }
            break
        case 409:
            msg = {
                code: 409,
                message: '冲突',
                data: response,
            }
            break
        case 410:
            msg = {
                code: 410,
                message: '已删除',
                data: response,
            }
            break
        case 411:
            msg = {
                code: 411,
                message: '需要有效长度',
                data: response,
            }
            break
        case 412:
            msg = {
                code: 412,
                message: '服务器未满足请求者在请求中设置的其中一个前提条件',
                data: response,
            }
            break
        case 413:
            msg = {
                code: 413,
                message: '请求实体过大',
                data: response,
            }
            break
        case 414:
            msg = {
                code: 414,
                message: '求情URI过长',
                data: response,
            }
            break
        case 415:
            msg = {
                code: 415,
                message: '不支持的媒体类型',
                data: response,
            }
            break
        case 416:
            msg = {
                code: 416,
                message: '请求范围不符合要求',
                data: response,
            }
            break
        case 417:
            msg = {
                code: 417,
                message: '未满足期望值',
                data: response,
            }
            break
        default:
            msg = {
                code: null,
                message: '未满足期望值',
                data: response,
            }
            break
    }
    if (!args.hideToast) {
        store.commit('errorTextFun', msg.message)
            // handleCommonError(msg)
    }
    return Promise.reject(msg)
}

export default request