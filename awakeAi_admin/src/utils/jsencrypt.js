import JSEncrypt from 'jsencrypt/bin/jsencrypt.min'

// 密钥对生成 http://web.chacuo.net/netrsakeypair


const publicKey = "MFwwDQYJKoZIhvcNAQEBBQADSwAwSAJBAMRz6JOGW7LPLyTkEyg5q8P2ZL5z+TnS\n" +
    "jr/cPCwVaIfdAfT9FLyRuKBUloSEtk0DM5aup1ELICwozzkF/39NC7sCAwEAAQ=="

// 加密
export function encrypt(txt) {
    const encryptor = new JSEncrypt()
    encryptor.setPublicKey(publicKey) // 设置公钥
    return encryptor.encrypt(txt) // 对数据进行加密
}

// 解密
export function decrypt(txt) {
    const encryptor = new JSEncrypt()
    encryptor.setPrivateKey(privateKey) // 设置私钥
    return encryptor.decrypt(txt) // 对数据进行解密
}