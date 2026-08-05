<!-- 首页 -->
<template>
  <view class="page-all">
    <cu-custom bgColor="bg-white" :isBack="false">
      <!-- <block slot="backText">返回</block> -->
      <div slot="content" style="color: #333; font-size: 36rpx">
        {{ userInfos.buildingName }}{{ userInfos.floorName
        }}{{ userInfos.roomName }}
      </div>
    </cu-custom>
    <div style="overflow: auto; flex: 1">
      <div class="videoBox">
        <!-- <sunny-video ref="sunnyVideo" videoHeight="230rpx" videoWidth="654rpx"
						src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" /> -->
        <video
          id="myVideo"
          src="http://awakeai.tpddns.cn:45000/1/1/playlist.m3u8"
          :autoplay="true"
          :controls="false"
        ></video>
      </div>
      <div class="contents">
        <!-- <u-button type="warning" size="mini" shape="circle" class="btns">查看回放</u-button> -->
        <yaokong @btn_click="btn_click" />
      </div>
    </div>
  </view>
</template>

<script>
import yaokong from "../../components/wf-yaokong/wf-yaokong.vue";
export default {
  components: {
    yaokong,
  },
  data() {
    return {
      userInfos: {},
    };
  },
  watch: {},
  onReady() {},
  onLoad() {},
  mounted() {
    this.init();
  },
  filters: {
    formatLatlon(val) {
      if (typeof val === "number") {
        return parseFloat(val).toFixed(2);
      }
      return 0.0;
    },
  },
  methods: {
    init() {
      this.api
        .get("userInfo", {})
        .then((ret) => {
          this.userInfos = ret.user;
        })
        .catch((e) => {
          uni.hideLoading();
        });
        
      this.api2
        .get("video", {}, 1, 1)
        .then((res) => {
        })
        .catch((e) => {});
    },
    btn_click(e) {
    },
  },
};
</script>
<style lang="scss" scoped>
::v-deep .cu-custom {
  .cu-bar .content {
    width: calc(100% - 50rpx);
  }
}
.page-all {
  position: absolute;
  width: 100%;
  height: calc(100% - 150rpx);
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  .videoBox {
    text-align: center;

    #myVideo {
      width: 702rpx;
      height: 444rpx;
      // margin: 0 auto;
    }
  }

  .contents {
    position: relative;
    padding: 73rpx 0;

    .btns {
      position: absolute;
      width: 144rpx;
      height: 58rpx;
      right: 30rpx;
      font-size: 24rpx;
      top: 30rpx;
    }
  }
}
</style>