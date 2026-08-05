import JSEncrypt from 'jsencrypt'

// 密钥对生成 http://web.chacuo.net/netrsakeypair

const publicKey =
  'MFwwDQYJKoZIhvcNAQEBBQADSwAwSAJBAMRz6JOGW7LPLyTkEyg5q8P2ZL5z+TnS\n' +
  'jr/cPCwVaIfdAfT9FLyRuKBUloSEtk0DM5aup1ELICwozzkF/39NC7sCAwEAAQ=='

export function encrypt(txt: string) {
  const encryptor = new JSEncrypt()
  encryptor.setPublicKey(publicKey) // 设置公钥
  const res = encryptor.encrypt(txt)
  if (!res) {
    return txt
  }
  return res // 对数据进行加密
}

// export function decrypt(txt: string) {
//   const encryptor = new JSEncrypt()
//   encryptor.setPrivateKey(privateKey) // 设置私钥
//   return encryptor.decrypt(txt) // 对数据进行解密
// }
