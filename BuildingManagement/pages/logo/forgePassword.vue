<template>
  <view class="flex-col page">
    <!-- <cu-custom bgColor="bg-white" isBack>
            <div slot="content" style="font-size: 36rpx;">找回密码</div>
        </cu-custom> -->
    <!-- <view class="heade">
			<image mode="widthFix" src="../../static/imgs/WY4.png"></image>
		</view> -->
    <view class="flex-col relative section_4">
      <view class="flex-col items-center">
        <u--form labelPosition="top" :labelStyle="labelStyle" :model="model1" :rules="rules" ref="uForm" class="forms" labelWidth="150">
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
          <u-form-item label="" prop="password" ref="item4">
            <u-input v-model="model1.password" :password="showPass" fontSize="28rpx" border="none" placeholder="输入新密码">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/6.svg"></image>

              <u-icon slot="suffix" name="eye-fill" color="rgba(128, 128, 128, 1)" v-if="showPass" @click="showPass =!showPass"></u-icon>
              <u-icon slot="suffix" name="eye-off" color="rgba(128, 128, 128, 1)" v-if="!showPass" @click="showPass =!showPass"></u-icon>

            </u-input>
          </u-form-item>
          <u-form-item label="" prop="password" ref="item4">
            <u-input v-model="model1.password1" :password="showPass1" fontSize="28rpx" border="none" placeholder="再次输入新密码">
              <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/6.svg"></image>
              <u-icon slot="suffix" name="eye-fill" color="rgba(128, 128, 128, 1)" v-if="showPass1" @click="showPass1 =!showPass1"></u-icon>
              <u-icon slot="suffix" name="eye-off" color="rgba(128, 128, 128, 1)" v-if="!showPass1" @click="showPass1 =!showPass1"></u-icon>

            </u-input>
          </u-form-item>
        </u--form>
      </view>
      <u-button type="warning" class="foot" text="找 回 密 码" @click="submit"></u-button>

    </view>
  </view>
</template>

<script>
import { encrypt } from '../../common/jsencrypt.js'
export default {
  data () {
    return {
      showPass: true,
      showPass1: true,
      labelStyle: {
        color: '#333',
        fontSize: '36rpx'
      },
      model1: {
        name: '',
        phone: '',
        code: '',
        username: '',
        password: '',
        password1: '',
      },
      rules: {
        phone: [
          {
            required: true,
            message: '请输入手机号',
            trigger: ['blur', 'change'],
          }],
        code: [
          {
            required: true,
            message: '请输入验证码',
            trigger: ['blur', 'change'],
          }],
        password: [
          {
            required: true,
            message: '请输入密码',
            trigger: ['blur', 'change'],
          }],
        password1: [
          {
            required: true,
            message: '请再次输入密码',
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
      if (this.$refs.uCode.canGetCode) {
        // 模拟向后端请求验证码
        uni.showLoading({
          title: '正在获取验证码'
        })
        setTimeout(() => {
          uni.hideLoading();
          // 这里此提示会被this.start()方法中的提示覆盖
          uni.$u.toast('验证码已发送');
          // 通知验证码组件内部开始倒计时
          this.$refs.uCode.start();
        }, 2000);
      } else {
        uni.$u.toast('倒计时结束后再发送');
      }
    },
    end () {
      // uni.$u.toast('倒计时结束');
    },
    start () {
      // uni.$u.toast('倒计时开始');
    },
    submit () {
      this.$refs.uForm.validate().then(res => {
        uni.$u.toast('校验通过')
        this.login()
      }).catch(errors => {
        uni.$u.toast('校验失败')
      })

    },
    //验证码 找回密码
    login () {
      // uni.showLoading({
      //   title: '登录中...'
      // });
      // let data = {
      //   phone: this.model1.phone,
      //   code: this.model1.code,
      //   userType: uni.getStorageSync('userType')
      // }
      // this.api
      //   .post("AUTHORIZATION_LOGIN_BY_PHONE", data).then(res => {
      //     uni.setStorageSync('token', res)
      //     this.api
      //       .get("userInfo", {}).then(ret => {
      //         uni.hideLoading();
      //         uni.setStorageSync('user_login_info', ret.user);

      //         this.toHomePage()
      //       })
      //       .catch((e) => {
      //         uni.hideLoading();
      //       });

      //   })
      //   .catch((e) => {
      //     uni.hideLoading();
      //   });

    },


  },
};
</script>

<style lang="scss" scoped>
  ::v-deep .uni-input-input {
    font-size: 28rpx;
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
    background-image: url('../../static/logo/logoBgm.png');
    background-size: 100% 100%;
    padding-top: 34vh;
    // .heade {
    // 	height: 507rpx;
    // 	width: 100%;
    // }
  }

  .section_4 {
    margin: -70rpx 24rpx 70rpx;
    flex: 1;
    // padding: 64rpx 48rpx 0;
    border-radius: 40rpx;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    .forms {
      width: 100%;
      padding: 48rpx 48rpx;
      height: 450rpx;

      ::v-deep .u-form-item__body {
        padding: 0 32rpx;
        line-height: 92rpx;
        margin-bottom: 24rpx;
        height: 92rpx;
      }
    }
  }
</style>