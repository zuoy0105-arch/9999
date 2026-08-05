<!-- 隐私政策 -->
<template>
    <view class="privacy">
        <!-- <cu-custom bgColor="bg-white" :isBack="true">
            <div slot="content" style="color: #333;font-size: 36rpx;">隐私政策</div>
        </cu-custom> -->
        
        <div class="content">
            <div>生效日期：2024年6月29日</div>
            <div class="title"> 欢迎使用睿首智能康养系统（以下简称“本系统”）。该系统目前处于测试阶段。本隐私政策旨在向您解释我们如何收集、使用和保护您的个人信息。请您仔细阅读本隐私政策，以了解我们对您
                1. 收集的信息</div>
            <div> 我们可能收集的个人信息类型包括但不限于：</div>
            <div> - 联络信息（如姓名、电子邮件地址、电话号码）；</div>
            <div> - 健康信息（如血压、心率、血氧等健康指标）；</div>
            <div>- 设备信息（如操作系统类型、设备型号）；</div>
            <div> - 使用信息（如系统使用情况、操作记录）。</div>
            <p>(1). 为识别您的设备ID并预防恶意程序及反作弊、提高服务安全性、保障运营质量及效率，我们会收集您的设备信息(包括IME1、设备序列号、OAID、MEID、Android
                lD、IMSI、GUID、MAC地址、SIM卡序列号)、已安装APP信息或运行中的进程信息</p>
            <p>(2). 为实现垃圾清理与运行加速功能，我们将请求您的存储权限获取外置存储信息(SD卡数据)，用以检查手机CPU、内存和SD卡情况。
            </p>
            <p>(3). 当你播放视频等内容时，为了适配你的设备状态，我们会调用设备的重力、加速度等传感器信息，以识别你的设备横竖屏状态。
            </p>
            <p>(4). 在你分享或接收被分享的信息时，需要在本地访问你的剪切板，读取其中包含的口令、分享码、链接，以实现跳转、分享、活动联动等功能或服务。
            </p>

            <div class="title"> 2. 信息的使用</div>
            <div> 我们收集的个人信息将用于以下目的：</div>
            <div>- 提供和维护本系统的功能和服务；</div>

            <div>- 分析和改进我们的服务；</div>
            <div>- 向您提供个性化的健康管理建议和服务；</div>
            <div>- 处理您的请求和交流；</div>
            <div> - 遵守法律法规及监管要求。</div>
            <div class="title"> 3. 信息的共享与披露</div>
            <div>我们不会将您的个人信息出售给第三方。在法律允许的情况下，我们可能与以下类别的第三方分享您的个人信息：</div>
            <div>- 为了提供服务和支持功能，我们可能与第三方服务提供商合作；</div>
            <div> - 在法律要求或法院命令的情况下，我们可能会披露您的个人信息。</div>
            <div class="title"> 4. 信息的保护措施</div>
            <div>我们采取合理的技术和组织措施来保护您的个人信息，防止未经授权的访问、使用或泄露。</div>
            <div class="title">5. 您的权利</div>
            <div> 您有权访问、更正、删除您的个人信息，以及限制我们对您个人信息的处理。您还有权选择不接收我们的营销通讯。</div>
            <div class="title"> 6. 隐私政策的更新</div>
            <div> 我们可能会不时更新本隐私政策。更新后的隐私政策将在本页面公布，并生效。请定期查看本隐私政策以了解最新信息。</div>
            <div class="title"> 7. 联系我们</div>
            <div>如果您对本隐私政策或您的个人信息处理有任何疑问或意见，请邮件联系我们：info@seysoai.com。</div>
            <div class="title">8. 账户注销流程</div>
            <div>步骤1.1：拨打我们的客服热线 13616216562，联系客户服务代表：（工作时间：周一到周五，早上10点到下午6点。）</div>
            <div>步骤1.2：提供您的账号信息及身份验证信息（如用户名、注册邮箱、绑定手机号码等）。</div>
            <div>步骤1.3：客服代表会核实您的身份，并记录注销申请。</div>
            <div>步骤1.4：客服代表将在3个工作日内处理您的注销申请，并通过电话或短信通知您结果。</div>














        </div>

    </view>
</template>

<script>
export default {
    data() {
        return {
            lists: []
        }
    },
    watch: {
    },
    onShow() {


    },
    mounted() {



    },
    methods: {



    }
}
</script>

<style lang="scss">
.privacy {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    ::v-deep .bg-white {
        background: #fff !important;

        .cuIcon-back {
            color: #000;
        }
    }

    .content {
        padding: 24rpx;
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto;

        >div {
            margin: 4rpx 0;
        }

        .title {
            font-size: 26rpx;
            font-weight: 700;
        }


    }
}
</style>