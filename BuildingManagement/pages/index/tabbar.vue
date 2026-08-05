<template>
  <view class="body">
    <index v-show="PageCur == '1'" ref="index"></index>
    <me v-show="PageCur == '2'" ref="me"></me>
    <senior v-show="PageCur == '3'" ref="senior"></senior>
    <alarm v-show="PageCur == '4'" ref="alarm"></alarm>

    <div class="handleBtn" @click="toInfo">
      <div>办理</div>
      <div>入住</div>
    </div>

    <view class="box" style="z-index: 9999;">
      <view class="cu-bar tabbar bg-white shadow foot">
        <view class="action" @click="navChange(1)" data-cur="1">
          <view class='cuIcon-cu-image'>
            <image v-if="PageCur == '1'" src="../../static/tabBar/tab1.svg"></image>
            <image v-if="PageCur != '1'" src="../../static/tabBar/tab1_1.svg"></image>
          </view>
          <view :class="PageCur == '1' ? 'color_main' : 'text-gray'">风险面板</view>
        </view>

        <view class="action" @click="navChange(2)" data-cur="2">
          <view class='cuIcon-cu-image'>
            <image v-if="PageCur == '2'" src="../../static/tabBar/tab2.svg"></image>
            <image v-if="PageCur != '2'" src="../../static/tabBar/tab2_1.svg"></image>
          </view>
          <view :class="PageCur == '2' ? 'color_main' : 'text-gray'">楼栋管理</view>
        </view>
        <view class="action" @click="navChange(3)" data-cur="3">
          <view class='cuIcon-cu-image'>
            <image v-if="PageCur == '3'" src="../../static/tabBar/tab3.svg"></image>
            <image v-if="PageCur != '3'" src="../../static/tabBar/tab3_1.svg"></image>
          </view>
          <view :class="PageCur == '3' ? 'color_main' : 'text-gray'">长辈管理</view>
        </view>
        <view class="action" @click="navChange(4)" data-cur="4">
          <view class='cuIcon-cu-image'>
            <image v-if="PageCur == '4'" src="../../static/tabBar/tab4.svg"></image>
            <image v-if="PageCur != '4'" src="../../static/tabBar/tab4_1.svg"></image>
          </view>
          <view :class="PageCur == '4' ? 'color_main' : 'text-gray'">警报中心</view>
        </view>
      </view>
    </view>

  </view>
</template>

<script>
import index from "./index.vue";	//风险面板
import me from "./me.vue";			//楼栋管理
import senior from "./senior.vue";	//长辈管理
import alarm from "./alarm.vue";	//警报中心
export default {
  components: {
    index,
    me,
    senior,
    alarm,
  },
  data () {
    return {
      PageCur: '1',


    };
  },
  created () {

  },
  onShow () {
    if (this.PageCur == '1') {
      this.$nextTick(() => {
        this.$refs.index.init();
      })
    } else if (this.PageCur == '2') {
      this.$nextTick(() => {
        this.$refs.me.init();
      })
    } else if (this.PageCur == '3') {
      this.$nextTick(() => {
        this.$refs.senior.init();
      })
    } else if (this.PageCur == '4') {
      this.$nextTick(() => {
        this.$refs.alarm.init();
      })
    }
  },
  onLoad () {
  },
  methods: {
    toInfo () {
      uni.navigateTo({
        url: '/pages/seniorManagement/elderlyInformation'
      });
    },
    navChange (e) {
      this.PageCur = e;
      if (this.PageCur == '1') {
        this.$nextTick(() => {
          this.$refs.index.init();
        })
      } else if (this.PageCur == '2') {
        this.$nextTick(() => {
          this.$refs.me.init();
        })
      } else if (this.PageCur == '3') {
        this.$nextTick(() => {
          this.$refs.senior.init();
        })
      } else if (this.PageCur == '4') {
        this.$nextTick(() => {
          this.$refs.alarm.init();
        })
      }


    },
  }
}
</script>

<style lang="scss">
  // .body{
  // 	height: 100vh;
  // }
  .color_main {
    color: #ff9900;
  }

  .box {
    // margin: 40rpx 0;
  }

  .box view.cu-bar {
    margin-top: 40rpx;
  }

  .logo_btn {
    width: 38 * 2rpx;
    height: 38 * 2rpx;
    position: absolute;
    z-index: 2;
    border-radius: 50%;
    top: -40rpx;
    left: 0rpx;
    right: 0;
    margin: auto;
    padding: 0;
  }

  .cu-bar.foot {
    bottom: -0.6% !important;
    height: 160rpx;
    background: #fff;
  }

  .cu-bar.tabbar .action.add-action {
    padding-top: 70rpx !important;
  }

  .cu-bar.tabbar .action {
    font-size: 28rpx;

    .cuIcon-cu-image {
      image {
        width: 48rpx;
        margin-bottom: 10rpx;
      }
    }
  }

  .handleBtn {
    position: fixed;
    width: 108rpx;
    height: 108rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    right: 15rpx;
    bottom: 300rpx;
    font-size: 28rpx;
    color: rgba(255, 255, 255, 1);
    background: rgba(255, 162, 75, 1);
    border-radius: 50%;
    z-index: 9999;
  }
</style>
