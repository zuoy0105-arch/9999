import request from './request2.js'
import storage from '@/utils/storage'
import config from '@/config2.js'


class Api {

    /**
     * 用户登陆
     * @returns 
     */
    async AUTHORIZATION_LOGIN_BY_CODE(data) {
            let res = await request({
                    method: 'get',
                    ignoreLogin: true, // 忽略登陆
                    url: config.api.AUTHORIZATION_LOGIN_BY_CODE,
                    data: data
                })
                // 计算过期时间
            res.expireDate = Date.now() + res.expires_in
            storage.set(`user_login_info`, res)
            return res;
        }
        /**
         * 统一发送post接口
         * @param {*} name 
         * @param {*} data 
         * @returns 
         */
    async post(name, data) {
            let res = await request({
                method: 'post',
                url: config.api[name],
                data: data
            })
            return res.data;
        }
        /**
         * 统一发送put接口
         * @param {*} name 
         * @param {*} data 
         * @returns 
         */
    async put(name, data) {
            let res = await request({
                method: 'put',
                url: config.api[name],
                data: data
            })
            return res.data;
        }
        /**
         * 统一发送get接口
         * @param {*} name 
         * @param {*} data 
         * @returns 
         */
    async get(name, data, type, type2) {
        let res = await request({
            method: 'get',
            url: config.api[name] + (type ? ('/' + type) : '') + (type2 ? ('/' + type2) : ''),
            data: data
        })
        return res.data;
    }
    async delete(name, data) {
        function filter(str) { // 特殊字符转义
            str += ''; // 隐式转换
            str = str.replace(/%/g, '%25');
            str = str.replace(/\+/g, '%2B');
            str = str.replace(/ /g, '%20');
            str = str.replace(/\//g, '%2F');
            str = str.replace(/\?/g, '%3F');
            str = str.replace(/&/g, '%26');
            str = str.replace(/\=/g, '%3D');
            str = str.replace(/#/g, '%23');
            return str;
        }

        function formateObjToParamStr(paramObj) {
            const sdata = [];
            for (let attr in paramObj) {
                sdata.push(`${attr}=${filter(paramObj[attr])}`);
            }
            return sdata.join('&');
        };

        console.log(data, '123');
        let res = await request({
            method: 'DELETE',
            url: config.api[name] + '?' + formateObjToParamStr(data),
            data: data
        })
        return res.data;
    }
    async upload(file) {
        let auth = storage.get(`user_login_info`)
        if (auth && auth.accessToken && auth.expireDate > Date.now()) {
            return new Promise((resolve, reject) => {
                uni.uploadFile({
                    url: `${config.api.baseURL}${config.api['COMMON_FILE_UPLOAD']}`,
                    filePath: file,
                    name: 'file',
                    formData: {},
                    header: {
                        "Authorization": `Bearer ${auth.accessToken}`
                    },
                    success: (res) => {
                        if (res.statusCode == 200) {
                            let data = JSON.parse(res.data)
                            if (data.code == 0) {
                                resolve(data.data)
                            } else {
                                reject(data.message)
                            }
                        } else {
                            reject(res.errMsg)
                        }
                    },
                    fail: (err) => {
                        reject(err)
                    }
                });
            })
        } else {
            return Promise.reject("登陆失效，请重新登陆")
        }
    }
}

export default new Api()