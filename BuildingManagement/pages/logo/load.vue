<template>
  <view class="loads">
    <div class="loads_item">
      <image src="../../static/logo/1.svg"></image>
      <div class="loads_item_btn" @click="toLogin(1)">我是长辈</div>
    </div>
    <u-divider text="或者"></u-divider>
    <div class="loads_item">
      <image src="../../static/logo/2.svg"></image>
      <div class="loads_item_btn" @click="toLogin(2)">我是管家</div>
    </div>
  </view>
</template>

<script>
export default {
  data () {
    return {

    };
  },
  onReady () {

  },
  onShow () {

  },
  onLoad () {
    // if(uni.getStorageSync('token')){
    //     uni.redirectTo({
    //          url: '/pages/index/tabbar'
    //     });
    // }
  },
  methods: {
    toLogin (val) {
      uni.setStorageSync('userType', val)
      uni.navigateTo({
        url: '/pages/logo/login'
      });
    },
  },
};
</script>

<style lang="scss" scoped>
  .loads {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background-image: linear-gradient(to bottom, #ffe9d4, #fff 30%);
    .loads_item {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      image {
        width: 384rpx;
        height: 384rpx;
        margin-bottom: 30rpx;
      }
      .loads_item_btn {
        background: rgba(254, 126, 7, 1);
        width: 452rpx;
        color: #fff;
        font-size: 36rpx;
        border-radius: 16rpx;
        text-align: center;
        line-height: 100rpx;
      }
    }
  }
</style>