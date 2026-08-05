<script>
import Vue from 'vue'
export default {
  onLaunch: function () {


    // var options = {
    //   success: function (response) {
    //     console.log("success  " + JSON.stringify(response));
    //     if (response.code == 1) {
    //       uni.setStorageSync('privacyInfo', '1')
    //       //用户已同意隐私政策，可以使用其它业务功能
          this.init();
    //     } else {

    //     }
    //   },
    //   fail: function (response) {
    //     console.log("fail  " + JSON.stringify(response));
    //   }
    // };
    // if (!uni.getStorageSync('privacyInfo')) {
    //   console.log('弹隐私政策啊?????');
    //   //弹出隐私政策协议框，引导用户同意隐私政策
    //   plus.runtime.showPrivacyDialog(options);
    // }

  },
  methods: {
    init() {
      uni.getSystemInfo({
        success: function (e) {
          // #ifndef MP
          Vue.prototype.StatusBar = e.statusBarHeight;
          if (e.platform == 'android') {
            Vue.prototype.CustomBar = e.statusBarHeight + 50;
          } else {
            Vue.prototype.CustomBar = e.statusBarHeight + 45;
          };
          // #endif

          // #ifdef MP-WEIXIN
          Vue.prototype.StatusBar = e.statusBarHeight;
          let custom = wx.getMenuButtonBoundingClientRect();
          Vue.prototype.Custom = custom;
          Vue.prototype.CustomBar = custom.bottom + custom.top - e.statusBarHeight + 4;
          // #endif		

          // #ifdef MP-ALIPAY
          Vue.prototype.StatusBar = e.statusBarHeight;
          Vue.prototype.CustomBar = e.statusBarHeight + e.titleBarHeight;
          // #endif
        }
      });


      let userinfo = uni.getStorageSync('user_login_info');
      //判断是否存在登录信息
      if (!userinfo.userId) {
        //不存在则跳转登录页
        plus.navigator.closeSplashscreen();
        console.log('登录页');
     
      } else {
        console.log('首页');
        if (uni.getStorageSync('userType') == '1') {
          //存在则关闭启动页进入首页
          uni.reLaunch({
            url: '/pages/index1/tabbar',
            success: () => {
              plus.navigator.closeSplashscreen();
            }
          })
        } else {
          //存在则关闭启动页进入首页
          uni.reLaunch({
            url: '/pages/index/tabbar',
            success: () => {
              plus.navigator.closeSplashscreen();
            }
          })
        }
      }
      this.checkUpdate();
    },
    checkUpdate() {
      let phonetype = uni.getSystemInfoSync().platform === "ios" ? "2" : "1";

      this.api
        .get("getVersion", {

        }, phonetype)
        .then((res) => {
          if (this.compareVersions(plus.runtime.version, res.clientVersion)) {
            this.downloadUrl = res.wgtUrl;
            if (phonetype == "1") {
              //苹果更新
              uni.showModal({
                //提醒用户更新
                title: "更新提示",
                content: "应用已更新，点击确定下载最新版本",
                success: (res) => {
                  if (res.confirm) {
                    this.getIosInfo();
                  }
                },
              });
            } else {
              //安卓更新
              uni.showModal({
                //提醒用户更新
                title: "更新提示",
                content: "应用已更新，点击确定下载最新版本",
                success: (res) => {
                  plus.runtime.openURL(res.data.downloadUrl);
                },
              });
            }
          }
        }).catch(err => {

        })




    },
    //链接苹果商店下载
    getIosInfo() {
      let appleId = "6449270583";
      plus.runtime.launchApplication(
        {
          action: "itms-apps://itunes.apple.com/cn/app/id" + appleId + "?mt=8",
        },
        function (e) {
        }
      );
    },
    compareVersions(currentVersion, newVersion) {
      const curr = currentVersion.split('.').map(Number);
      const newVer = newVersion.split('.').map(Number);
      for (let i = 0; i < Math.max(curr.length, newVer.length); i++) {
        const a = curr[i] || 0;
        const b = newVer[i] || 0;
        if (a > b) return false;
        if (a < b) return true;
      }
      return false; // 当前版本大于或等于新版本
    }
  },
  onShow: function () {
    console.log('App Show')
  },
  onHide: function () {
    console.log('App Hide')
  }
}
</script>

<style lang="scss">
@import 'colorui/main.css';
@import 'colorui/icon.css';
@import 'uview-ui/index.scss';
</style>
