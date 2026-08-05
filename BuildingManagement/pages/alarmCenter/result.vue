<!-- 处理结果 -->
<template>
    <view class="result">
        <cu-custom bgColor="bg-white" isBack>
            <div slot="content" style="color: #333;font-size: 36rpx;">处理结果</div>
        </cu-custom>
        <div class="content">
            <image class="imgs" mode="widthFix" v-if="levelType=='danger'" src="../../static/imgs/resultSuccess.svg"></image>
            <image class="imgs" mode="widthFix" v-else src="../../static/imgs/resulterror.svg"></image>
            <div class="tit">操作成功</div>
            <!-- <div class="titSub">xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</div> -->
        </div>
        <div class="foot">
            <u-button :type="levelType=='danger' ?'error':'warning'" text="返 回" @click="backs"></u-button>

        </div>
    </view>
</template>

<script>
export default {
    components: {
    },
    data() {
        return {
            levelType:'',
        }
    },
    watch: {
    },
    onReady() {

    },
    onLoad() {
        this.levelType = uni.getStorageSync('alertInfo').riskLevel || uni.getStorageSync('alertInfo').finalRiskType
    },
    mounted() {
    },
    methods: {
        backs(){
            uni.reLaunch({
                 url: "/pages/index/tabbar"
            });
        },
        btn_click(e) {
        },
    }
}
</script>
<style lang="scss" scoped>
.result {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    background: #fff;

    ::v-deep .cu_custom_temp {
        background: #fff;

        .cuIcon-back {
            color: #000;
        }
    }

    .content {
        flex: 1;
        overflow: hidden;
        text-align: center;
        color: rgba(51, 51, 51, 1);
        padding: 160rpx 24rpx 0;
        .imgs {
            width: 117rpx;
        }

        .tit {
            font-size: 36rpx;
            margin: 40rpx 0 20rpx;
        }

        .titSub {
            font-size: 26rpx;
            color: rgba(153, 153, 153, 1);
            word-wrap: break-word;
        }
    }

    .foot {
        background: #fff;
        padding: 12rpx 24rpx;
    }
}
</style>