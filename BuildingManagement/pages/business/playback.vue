<!-- 监控回放 -->
<template>
    <view class="playback">
        <cu-custom bgColor="transparent" isBack>
            <div slot="content" style="color: #fff;font-size: 36rpx;">监控回放</div>
        </cu-custom>
        <div class="videoBox">
        
                <image src="https://ask.dcloud.net.cn/static/images/side/ask_right_unicloud_class.jpg" style="width:100%;height: 100%;" alt="" />
                <!-- <sunny-video ref="sunnyVideo" videoHeight="230rpx" videoWidth="654rpx"
                    src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" /> -->
                <video id="myVideo"
									src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" enable-danmu
									danmu-btn controls></video>
          
        </div>
        <div class="operation">
            <div class="operation_l">
                <div>流畅</div>
                <div>1x</div>
            </div>
            <div class="operation_m">
                <u-icon color="#fff" v-if="states == '1'" name="play-right-fill"></u-icon>
                <u-icon color="#fff" v-else name="pause"></u-icon>
            </div>
            <div class="operation_r">
                <u-icon color="#fff" name="pause"></u-icon>
            </div>
        </div>
        <div class="contents">
            <div class="contents_tit">
                <div class="contents_tit_l">
                    <div class="t">云录像</div>
                    <div class="m">|</div>
                    <div>{{ dates }}</div>
                </div>
                <div class="contents_tit_r" @click="show = true">时间筛选 <u-icon color="#666" size="12"
                        name="arrow-down"></u-icon> </div>
            </div>

            <div class="contents_list">
                <div v-for="(item, index) in list" :key="index" class="contents_list_item">
                    <image src="../../static/me/ef28c0.png"></image>
                    <div class="tigs">50秒</div>
                </div>
            </div>

            <u-datetime-picker :show="show" :formatter="formatter" v-model="value1" mode="date" @confirm="show = false"
                @cancel="show = false"></u-datetime-picker>
        </div>
    </view>
</template>

<script>
export default {
    components: {
    },
    data() {
        return {
            show: false,
            value1: new Date(),
            states: "1",
            dates: '',
            list: [1, 1, 1, 1, 1, 1]
        }
    },
    watch: {
    },
    onReady() {
    },
    onLoad() {
    },
    mounted() {
        var myDate = new Date();
        var year = myDate.getFullYear();
        var month = myDate.getMonth() + 1;
        var date = myDate.getDate();
        this.dates = '今日 ： ' + year + '-' + month + '-' + date;
    },
    filters: {

    },
    methods: {
        formatter(type, value) {
            if (type === 'year') {
                return `${value}年`
            }
            if (type === 'month') {
                return `${value}月`
            }
            if (type === 'day') {
                return `${value}日`
            }
            return value
        },
    }
}
</script>
<style lang="scss" scoped>
::v-deep .cu-custom {
    .action {
        color: #fff;
    }
}

.playback {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #000;

    .videoBox {
        text-align: center;

        #myVideo {
            width: 702rpx;
            height: 444rpx;
            // margin: 0 auto;
        }
    }

    .operation {
        color: #fff;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20rpx 24rpx;
        position: relative;

        .operation_l {
            font-size: 24rpx;
            display: flex;

            >div {
                margin-right: 16rpx;
                padding: 0 24rpx;
                line-height: 42rpx;
                border: 1rpx solid #fff;
                border-radius: 10rpx;
            }
        }

        .operation_m {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
        }

        .operation_r {}
    }


    .contents {
        position: relative;

        background: #fff;
        flex: 1;
        border-radius: 40rpx 40rpx 0 0;
        padding: 24rpx;

        .contents_tit {
            display: flex;
            justify-content: space-between;

            .contents_tit_l {
                display: flex;
                align-items: center;
                color: #999;
                font-size: 24rpx;

                .t {
                    font-size: 32rpx;
                    color: #000;
                    font-weight: 700;
                }

                .m {
                    margin: 0 16rpx;
                }
            }

            .contents_tit_r {
                display: flex;
                align-items: center;
                font-size: 24rpx;
                color: #666;
            }
        }

        .contents_list {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;

            .contents_list_item {
                width: 342rpx;
                height: 196rpx;
                border-radius: 10rpx;
                overflow: hidden;
                margin-top: 18rpx;
                position: relative;

                >image {
                    width: 100%;
                    height: 100%;
                }

                .tigs {
                    position: absolute;
                    right: 16rpx;
                    top: 12rpx;
                    background: rgba(0, 0, 0, 0.6);
                    line-height: 42rpx;
                    color: #fff;
                    border-radius: 10rpx;
                    padding: 0 30rpx;
                    font-size: 20rpx;
                }
            }
        }
    }

}
</style>