<template>
    <view class="flex-col page">
        <cu-custom bgColor="bg-white" :isBack="true" style="position: fixed;
    z-index: 999999999999999999;
    width: 100%;
    top: 0;">
            <div slot="content" style="font-size: 36rpx;"></div>
        </cu-custom>
        <!-- <view class="heade">
			<image mode="widthFix" src="../../static/imgs/WY4.png"></image>
		</view> -->
        <view class="flex-col relative section_4">
            <view class="flex-col items-center">
                <u--form labelPosition="top" :labelStyle="labelStyle" :model="model1" :rules="rules" ref="uForm"
                    class="forms" labelWidth="150">
                    <u-form-item label="" prop="username" ref="item2">
                        <u-input v-model="model1.username" fontSize="28rpx" border="none" placeholder="请输入手机号">
                            <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/3.svg">
                            </image>
                        </u-input>
                    </u-form-item>

                    <u-form-item label="" prop="password" ref="item4">
                        <u-input v-model="model1.password" :password="showPass" fontSize="28rpx" border="none"
                            placeholder="输入密码">
                            <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/6.svg">
                            </image>
                            <u-icon slot="suffix" name="eye-fill" color="rgba(128, 128, 128, 1)" v-if="showPass"
                                @click="showPass = !showPass"></u-icon>
                            <u-icon slot="suffix" name="eye-off" color="rgba(128, 128, 128, 1)" v-if="!showPass"
                                @click="showPass = !showPass"></u-icon>

                        </u-input>
                    </u-form-item>
                    <u-form-item label="" prop="password" ref="item4">
                        <u-input v-model="model1.password1" :password="showPass1" fontSize="28rpx" border="none"
                            placeholder="确认密码">
                            <image slot="prefix" style="width: 40rpx;height:40rpx" src="../../static/logo/6.svg">
                            </image>
                            <u-icon slot="suffix" name="eye-fill" color="rgba(128, 128, 128, 1)" v-if="showPass1"
                                @click="showPass1 = !showPass1"></u-icon>
                            <u-icon slot="suffix" name="eye-off" color="rgba(128, 128, 128, 1)" v-if="!showPass1"
                                @click="showPass1 = !showPass1"></u-icon>

                        </u-input>
                    </u-form-item>
                </u--form>
            </view>
            <u-button type="warning" class="foot" text="立即注册" :loading="loading" @click="submit"></u-button>

        </view>
        <div class="prompt_two">
            <u-checkbox-group v-model="checked" placement="row">
                <u-checkbox activeColor="#FF9900" name="1"></u-checkbox>勾选将代表本人已阅读并同意 <text style="color: #fe7e07;"
                    @click="toPrivacy">《隐私政策》</text>和 <text style="color: #fe7e07;" @click="toUser">《用户协议》</text>
            </u-checkbox-group>

        </div>
    </view>
</template>

<script>
import { encrypt } from '../../common/jsencrypt.js'
export default {
    data() {
        return {
            checked: [],
            loading: false,
            showPass: true,
            showPass1: true,
            labelStyle: {
                color: '#333',
                fontSize: '36rpx'
            },
            model1: {
                name: '',
                username: '',
                code: '',
                username: '',
                password: '',
                password1: '',
            },
            rules: {
                username: [
                    {
                        required: true,
                        message: '请输入手机号',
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
    onReady() {

    },
    onShow() {

    },
    onLoad() {
    },
    methods: {
        backs() {
            uni.navigateBack();
        },
        onTabClick(index) {
            this.activeTabIndex = index
        },
        codeChange(text) {
            this.tips = text;
        },
        getCode() {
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
        end() {
            // uni.$u.toast('倒计时结束');
        },
        start() {
            // uni.$u.toast('倒计时开始');
        },
        toPrivacy() {
            uni.navigateTo({
                url: '/pages/logo/privacy'
            });
        },
        toUser() {
            uni.navigateTo({
                url: '/pages/logo/user'
            });
        },
        submit() {
            if (this.checked.length == 0) {
                uni.showToast({
                    title: '请先阅读并同意《用户服务协议》',
                    duration: 2000,
                    icon: 'none'
                });
                return
            }
            this.$refs.uForm.validate().then(res => {
                if (this.model1.password != this.model1.password1) {
                    uni.$u.toast('两次密码不一致')
                    return
                }

                this.login1()
            }).catch(errors => {
            })


        },
        //账号密码登录
        login1() {
            uni.showLoading({
                title: '注册中...'
            });
            this.loading = true;
            this.api
                .post("register", this.model1).then(res => {
                    uni.hideLoading();
                    uni.navigateBack();
                    setTimeout(() => {
                        uni.$u.toast('注册成功')
                    }, 500);
                    this.loading = false;
                })
                .catch((e) => {
                    uni.hideLoading();
                    this.loading = false;
                });
        },
    },
};
</script>

<style lang="scss" scoped>
::v-deep .uni-input-input {
    font-size: 28rpx;
}

::v-deep .cuIcon-back {
    color: #000;
}

.codeTig {
    color: #fff;
    font-size: 24rpx;
    height: 60rpx;
    line-height: 60rpx;
    padding: 0 20rpx;
    background: #FF9900;
    border-radius: 10rpx;
}

.foot {
    margin: 0 48rpx;
    border-radius: 50rpx;
    height: 98rpx;
    line-height: 98rpx;
    width: auto;
    background-image: linear-gradient(to right, rgba(254, 126, 7, 1), rgba(255, 172, 95, 1) 100%);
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

.prompt_two {
    padding: 30rpx;
    color: rgba(153, 153, 153, 1);
    display: flex;

    ::v-deep .u-checkbox-group--row {
        flex-wrap: wrap;
        width: 100%;
        justify-content: center;
        font-size: 24rpx;
    }

}
</style>