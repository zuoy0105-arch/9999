<template>
  <view class="flex-col page">
    <!-- <view class="heade">
			<image mode="widthFix" src="../../static/imgs/WY4.png"></image>
		</view> -->
    <view class="flex-col relative section_4">
      <view class="flex-col items-center">

        <div class="tab-list-cnt">
          <div class="tab-list">
            <div v-for="(tab, index) in tabList" :key="index" :class="'tab_item'" @click="onTabClick(index)">
              <div>{{ tab.label }}</div>
              <div class="slider" v-if="activeTabIndex == index"></div>
            </div>
            <div :style="{ 'transform': `translateX(${activeTabIndex * 100}%)` }" class="tab-selected">
              <div class="left"></div>
              <div class="right"></div>
            </div>
          </div>
        </div>

        <u--form labelPosition="top" :labelStyle="labelStyle" :model="model1" :rules="rules" ref="uForm" v-show="activeTabIndex == 0" class="forms" labelWidth="150">
          <u-form-item label="" prop="phone" ref="item2">
            <u-input v-model="model1.phone" fontSize="28rpx" border="none" placeholder="请输入手机号">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/3.svg"></image>
            </u-input>
          </u-form-item>
          <u-form-item label="" prop="code" ref="item3">
            <u-input v-model="model1.code" fontSize="28rpx" border="none" placeholder="请输入验证码">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/4.svg"></image>
            </u-input>
            <span @tap="getCode" slot="right" class="codeTig">{{ tips }}</span>
            <u-code :seconds="seconds" @end="end" @start="start" ref="uCode" @change="codeChange"></u-code>
          </u-form-item>
        </u--form>
        <u--form labelPosition="top" :labelStyle="labelStyle" :model="model2" :rules="rules1" ref="uForm1" v-show="activeTabIndex == 1" class="forms" labelWidth="150">
          <u-form-item label="" prop="username" ref="item2">
            <u-input v-model="model2.username" fontSize="28rpx" border="none" placeholder="请输入账号">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/5.svg"></image>
            </u-input>
          </u-form-item>
          <u-form-item label="" prop="password" ref="item4">
            <u-input v-model="model2.password" v-show="showPass" type="password" fontSize="28rpx" border="none" placeholder="请输入密码">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/6.svg"></image>

              <u-icon slot="suffix" name="eye-fill" color="rgba(128, 128, 128, 1)" @click="showPass = false"></u-icon>
              <!-- <u-icon slot="suffix" name="eye-off" color="rgba(128, 128, 128, 1)" v-if="!showPass" @click="showPass = true"></u-icon> -->

            </u-input>
            <u-input v-model="model2.password" v-show="!showPass" type="text" fontSize="28rpx" border="none" placeholder="请输入密码">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/6.svg"></image>
              <!-- <u-icon slot="suffix" name="eye-fill" color="rgba(128, 128, 128, 1)" v-if="showPass" @click="showPass = false"></u-icon> -->
              <u-icon slot="suffix" name="eye-off" color="rgba(128, 128, 128, 1)" @click="showPass = true"></u-icon>

            </u-input>
          </u-form-item>
          <!-- <div v-if="activeTabIndex == 1" class="resetBtn" @click="toForge">重置密码</div> -->
        </u--form>
      </view>
      <div>
        <u-button type="warning" class="foot" text="登 录" @click="submit"></u-button>
        <div @click="toRegister" style="color: #8d8d8d;margin-top: 30rpx;
    text-decoration: underline;
    text-align: center;">没有账号?点击注册</div>
      </div>
      <div class="prompt">
        <div>
          <div class="prompt_one" @click="backs">
            <image src="../../static/logo/back.svg" mode="widthFix"></image>切换身份
          </div>
          <div class="prompt_two">
            <u-checkbox-group v-model="checked" placement="row">
              <u-checkbox activeColor="#FF9900" name="1"></u-checkbox>勾选将代表本人已阅读并同意 <text style="color: #fe7e07;" @click="toPrivacy">《隐私政策》</text>和 <text style="color: #fe7e07;"
                @click="toUser">《用户协议》</text>
            </u-checkbox-group>

          </div>
        </div>
      </div>
    </view>
  </view>
</template>

<script>
import { encrypt } from '../../common/jsencrypt.js'
export default {
  data () {
    return {
      showPass: true,
      checked: [],
      tabList: [{
        name: '1',
        label: '验证码登录',
      }, {
        name: '2',
        label: '密码登录',
      }],
      activeTabIndex: 0,
      labelStyle: {
        color: '#333',
        fontSize: '36rpx'
      },
      model1: {
        phone: '',
        code: '',
        uuid: '',
      },
      model2: {
        username: '',
        password: '',
      },
      rules: {
        phone: [
          {
            required: true,
            message: '请输入手机号',
            trigger: ['change', 'blur'],
          },
          {
            // 自定义验证函数，见上说明
            validator: (rule, value, callback) => {

              // this.$u.test.mobile()就是返回true或者false的
              return this.$u.test.mobile(value);
            },
            message: '手机号码不正确',
            // 触发器可以同时用blur和change
            trigger: ['change', 'blur'],
          }],
        code: [
          {
            required: true,
            message: '请输入验证码',
            trigger: ['blur', 'change'],
          }],

      },
      rules1: {
        username: [
          {
            required: true,
            message: '请输入账号',
            trigger: ['blur', 'change'],
          }],
        password: [
          {
            required: true,
            message: '请输入密码',
            trigger: ['blur', 'change'],
          }],

      },
      tips: '获取验证码',
      seconds: 60,
    };
  },
  onReady () {

  },
  onShow () {

  },
  onLoad () {
  },
  methods: {
    toPrivacy () {
      uni.navigateTo({
        url: '/pages/logo/privacy'
      });
    },
    toUser () {
      uni.navigateTo({
        url: '/pages/logo/user'
      });
    },
    toForge () {
      uni.navigateTo({
        url: '/pages/logo/forgePassword'
      });
    },
    toRegister () {
      uni.navigateTo({
        url: '/pages/logo/register'
      });
    },
    backs () {
      uni.navigateBack();
    },
    onTabClick (index) {
      this.activeTabIndex = index
    },
    codeChange (text) {
      this.tips = text;
    },
    getCode () {
      if (!this.$u.test.mobile(this.model1.phone)) {
        uni.$u.toast('请输入正确的手机号');
      } else {
        if (this.$refs.uCode.canGetCode) {
          // 模拟向后端请求验证码
          uni.showLoading({
            title: '正在获取验证码'
          })
          this.api
            .get("smsCaptcha", { phone: this.model1.phone }).then(ret => {
              this.model1.uuid = ret;
              uni.hideLoading();
              // 这里此提示会被this.start()方法中的提示覆盖
              uni.$u.toast('验证码已发送');
              // 通知验证码组件内部开始倒计时
              this.$refs.uCode.start();
            })
            .catch((e) => {
              uni.hideLoading();
            });

        } else {
          // uni.$u.toast('倒计时结束后再发送');
        }
      }

    },
    end () {
      // uni.$u.toast('倒计时结束');
    },
    start () {
      // uni.$u.toast('倒计时开始');
    },
    submit () {
      if (this.checked.length == 0) {
        uni.showToast({
          title: '请先阅读并同意《用户服务协议》',
          duration: 2000,
          icon: 'none'
        });
        return
      }
      if (this.activeTabIndex == 0) {
        this.$refs.uForm.validate().then(res => {
          // uni.$u.toast('校验通过')
          this.login()
        }).catch(errors => {
          // uni.$u.toast('校验失败')
        })
      } else {
        this.$refs.uForm1.validate().then(res => {
          // uni.$u.toast('校验通过')
          this.login1()
        }).catch(errors => {
          // uni.$u.toast('校验失败')
        })
      }

    },
    //验证码登录
    login () {
      uni.showLoading({
        title: '登录中...'
      });
      let data = {
        phone: this.model1.phone,
        code: this.model1.code,
        uuid: this.model1.uuid,
        clientType: uni.getStorageSync('userType') == '1' ? 'common' : 'buildingManagerRole'
      }
      this.api
        .post("smsLogin", data).then(res => {
          uni.setStorageSync('token', res)
          this.api
            .get("userInfo", {}).then(ret => {
              uni.hideLoading();
              uni.setStorageSync('user_login_info', ret.user);

              this.toHomePage()
            })
            .catch((e) => {
              uni.hideLoading();
            });

        })
        .catch((e) => {
          uni.hideLoading();
        });

    },
    //账号密码登录
    login1 () {
      uni.showLoading({
        title: '登录中...'
      });
      let data = {
        username: this.model2.username,
        password: encrypt(this.model2.password),
        clientType: uni.getStorageSync('userType') == '1' ? 'common' : 'buildingManagerRole'
      }
      this.api
        .post("AUTHORIZATION_LOGIN_BY_PHONE", data).then(res => {
          uni.setStorageSync('token', res)
          this.api
            .get("userInfo", {}).then(ret => {
              uni.hideLoading();
              uni.setStorageSync('user_login_info', ret.user);

              this.toHomePage()
            })
            .catch((e) => {
              uni.hideLoading();
            });

        })
        .catch((e) => {
          uni.hideLoading();
        });
    },
    toHomePage () {
      if (uni.getStorageSync('userType') == '1') {
        uni.reLaunch({
          url: '/pages/index1/tabbar'
        });
      } else {
        uni.reLaunch({
          url: '/pages/index/tabbar'
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
  ::v-deep .uni-input-input {
    font-size: 28rpx;
  }

  ::v-deep .u-checkbox-group--row {
    flex-wrap: wrap;
    width: 100%;
    justify-content: center;
    font-size: 24rpx;
  }

  .codeTig {
    color: #fff;
    font-size: 24rpx;
    height: 60rpx;
    line-height: 60rpx;
    padding: 0 20rpx;
    background: #ff9900;
    border-radius: 10rpx;
  }

  .foot {
    margin: 0 48rpx;
    border-radius: 50rpx;
    height: 98rpx;
    line-height: 98rpx;
    width: auto;
    background-image: linear-gradient(
      to right,
      rgba(254, 126, 7, 1),
      rgba(255, 172, 95, 1) 100%
    );
  }

  .page {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    // background-image: linear-gradient(to bottom, #ffe9d4, #fff 100%);
    background-image: url('../../static/logo/logoBgm.png');
    background-size: 100% 100%;
    padding-top: 34vh;
    // .heade {
    // 	height: 507rpx;
    // 	width: 100%;
    // }
  }

  .section_4 {
    margin: -70rpx 24rpx 0;
    flex: 1;
    // padding: 64rpx 48rpx 0;
    background-color: #fffffff0;
    border-radius: 40rpx 40rpx 0 0;
    overflow: hidden;
    box-shadow: 0rpx 2rpx 4.8rpx #0000000a;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .forms {
      width: 100%;
      padding: 48rpx 48rpx;
      height: 320rpx;

      ::v-deep .u-form-item__body {
        padding: 0 32rpx;
        line-height: 92rpx;
        margin-bottom: 24rpx;
        height: 92rpx;
        background: #f7f9f8;
      }

      .resetBtn {
        color: rgba(153, 153, 153, 1);
        font-size: 32rpx;
        text-align: right;
        margin-top: 10rpx;
      }
    }

    $tab-height: 52px;
    $active-color: #ffffff;
    $default-color: #fdf9f1;
    $primary-color: #fff;

    @mixin tabSelected($bgColor, $skewX) {
      position: absolute;
      width: 12px;
      height: $tab-height;
      background: $bgColor;
      transform: skewX($skewX); // 重点
    }

    .tab-list-cnt {
      position: sticky;
      top: 0;
      border-radius: 12px 12px 0 0;
      background-color: $default-color;
      overflow: hidden;
      z-index: 2;
      width: 100%;

      .tab-list {
        width: 100%;
        position: relative;
        display: flex;
        border-radius: 12px 12px 0 0;

        .tab_item {
          flex: 1;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-basis: 20%;
          height: $tab-height;
          color: #000;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;

          .slider {
            position: absolute;
            bottom: 10rpx;
            left: 50%;
            width: 50rpx;
            height: 12rpx;
            background: #000;
            border-radius: 10rpx;
            transform: translateX(-50%);
          }
        }

        .tab-icon {
          width: 18px;
          height: 18px;
          margin-right: 8px;
          margin-top: 1px;
        }

        .tab-selected {
          position: absolute;
          width: 50%;
          height: $tab-height;
          background: #ffffff;
          border-radius: 12px 12px 0 0;
          box-shadow: 24px 40px 0 $active-color, -24px 40px 0 0 $active-color; // 重点
          opacity: 1;
          z-index: -1;
          transition: 0.3s ease-in-out;

          .left {
            @include tabSelected($default-color, -15deg);
            left: -18px;
            border-bottom-right-radius: 12px;
          }

          .right {
            @include tabSelected($default-color, 15deg);
            right: -18px;
            border-bottom-left-radius: 12px;
          }
        }

        .tab-selected::before {
          content: '';
          @include tabSelected($active-color, -15deg);
          left: -6px;
          border-top-left-radius: 12px;
        }

        .tab-selected::after {
          content: '';
          @include tabSelected($active-color, 15deg);
          right: -6px;
          border-top-right-radius: 12px;
        }
      }
    }

    .prompt {
      padding-bottom: 30rpx;
      display: flex;
      align-items: center;
      flex-direction: column;

      .prompt_one {
        display: flex;
        align-items: center;
        font-size: 32rpx;
        justify-content: center;

        image {
          width: 45rpx;
          margin-right: 20rpx;
        }
      }

      .prompt_two {
        margin-top: 30rpx;
        color: rgba(153, 153, 153, 1);
        display: flex;
      }
    }
  }
</style>