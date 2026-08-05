export default {
  api: {
    // 服务器域名
    // baseURL: 'http://awakeai.tpddns.cn:45001',
	baseURL: 'http://104.28.90.4/dev-api/',

    userInfo: '/getInfo', //用户信息
    AUTHORIZATION_LOGIN_BY_PHONE: "/login", //登录
    getCode: "/captchaImage", //code
    riskHead: '/biz/action/risk/statistic', //风险面板
    riskList: '/biz/action/risk/', //风险面板分类列表

    riskDeal: '/biz/action/risk/deal', //处理风险

    eldersRiskDeal: '/biz/action/risk/user', //长辈列表
    eldersInfo: '/biz/action/risk/deal/list', //userid查询风险处理日志

    eldersInfoSave: '/system/user', //修改长辈信息


    systemUserInfo: '/biz/building/user/room/info', //根据房间id 用户id 查询老人详细信息

    buildUserInfo: '/biz/building/user/manager/', // 房间id查询所有楼管

    buildRoomInfo: '/biz/building/user/room/', // 房间id查询 房间信息

    floorList: '/biz/action/risk/floor', //楼栋首页列表
    floorRoomList: '/biz/action/risk/room/', //楼栋首页 楼层每个房间列表


    cameraInfo: '/biz/camera/room/', //根据房间id查摄像头信息

    getVersion: '/getVersion/', //app版本号 1.0.0


    getBuildList: '/biz/building/buildings', //获取楼管所有楼栋
    getFloorList: '/biz/building/floors/', //楼栋 获取楼层
    getRoomList: '/biz/building/rooms/', //楼层获取房间

    register: '/register', //注册

    smsCaptcha: '/smsCaptcha',//根据手机号获取验证码
    smsLogin: '/smsLogin',//验证码登录
  },
}