<!-- 长辈管理 -->
<template>
  <view class="building" :class="[
    type == 'danger' ? 'heightBuild' : '',
    type == '' ? 'defaultBuild' : '',
  ]">
    <cu-custom bgColor="bg-white" isBack>
      <div slot="content" style="font-size: 36rpx">{{ roomInfo.name }}</div>
    </cu-custom>
    <div class="content">
      <div class="content_head" @click="toInfo">

        <image v-if="roomUserInfo.avatar" :src="roomUserInfo.avatar" alt="" />
        <image v-else src="../../static/me/tx.png" alt="" />
        <div class="userInfo_cont">
          <div>{{ roomUserInfo.userName || "" }}</div>
          <div class="btm">年龄：{{ roomUserInfo.age || "" }}</div>
        </div>
        <div class="logout">
          <u-icon name="arrow-right" color="#fff"></u-icon>
        </div>
      </div>
      <div class="content_middle">
        <div class="content_middle_item">
          <div class="content_middle_item_l">
            <div class="t">生活管家</div>
            <div @click="toLookDetail(butlerName)">{{ butlerName }}</div>
          </div>
          <div class="content_middle_item_r">
            <image src="../../static/imgs/people.svg" mode="widthFix" alt="" />
          </div>
        </div>
        <div class="content_middle_item">
          <div class="content_middle_item_l">
            <div class="t">摄像头状态</div>
            <div v-if="camerainfos.status == '0'" class="color1">离线</div>
            <div v-if="camerainfos.status == '1'">正常</div>
          </div>
          <div class="content_middle_item_r">
            <image src="../../static/imgs/camera.svg" mode="widthFix" alt="" />
          </div>
        </div>
      </div>
      <div class="content_list">
        <u-steps current="-1" direction="column" dot>
          <u-steps-item :class="item.act == 'camera offline' ? 'equipment' : ''" :title="item.act == 'camera offline'
              ? '设备故障'
              : item.startTime.split(' ')[1] +
              (item.riskLevel == 'normal' ? '  ' + item.actCn : '')
            " v-for="(item, index) in lists" :key="index">
            <div slot="desc" class="content_two_list_item"
              v-if="item.riskLevel != 'normal' && item.act != 'camera offline'">
              <div class="content_two_list_item_o">
                <div class="color1" v-if="item.riskLevel == 'danger'">
                  高等风险警报
                </div>
                <div class="color2" v-if="item.riskLevel == 'warning'">
                  中等风险警报
                </div>

                <div class="btns" :class="item.riskLevel == 'warning' ? 'warningBtn' : ''" v-if="item.status == '0'"
                  @click="alarm(item)">
                  解除报警
                </div>
                <div class="btns" v-if="item.status == '1'" style="background: #999">
                  处理完毕
                </div>
                <div class="btns" v-if="item.status == '2'" style="background: #999">
                  误触
                </div>
              </div>
              <div class="content_two_list_item_t">
                <!-- <video id="myVideo"
                                    src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" enable-danmu
                                    danmu-btn controls></video> -->
                <image src="../../static/imgs/29.png" style="width: 100%; height: 100%" alt=""
                  @click="showVideo = true; item.flag = '2'" />
              </div>
              <div class="content_two_list_item_h">
                {{ item.actCn || "正常" }}
              </div>
            </div>
            <div v-else slot="desc" class="content_two_list_item">
              {{ item.actCn }}
            </div>
          </u-steps-item>
        </u-steps>
      </div>
    </div>
    <div>
      <u-modal :show="show" title="解除警报" :showConfirmButton="false">
        <div slot="default" class="modal_box">
          <div class="modal_o">请您确定后，选择对应操作</div>
          <div class="modal_t" @click="toAlarmProcessing">人工处理</div>
          <div class="modal_h" @click="falseAlarm">系统误报</div>
          <div class="modal_f" @click="show = false">取消</div>
        </div>
      </u-modal>
    </div>
    <div>
      <u-modal :show="showVideo" :showConfirmButton="false" closeOnClickOverlay @close="showVideo = false">
        <view class="slot-content">
          <video id="myVideo" src="http://awakeai.tpddns.cn:45000/1/1/playlist.m3u8" :autoplay="true"
            :controls="false"></video>
        </view>
      </u-modal>
    </div>
  </view>
</template>

<script>
export default {
  data() {
    return {
      showVideo: false,
      show: false,
      butlerName: "",
      type: "",
      userId: "",
      roomId: "",
      roomUserInfo: {},
      roomInfo: {},
      lists: [],
      camerainfos: {},
    };
  },
  watch: {},
  onShow() { },
  onLoad(e) {
    this.type = e.type;
    this.userId = e.userId;
    this.roomId = e.roomId;
    this.init();
  },
  mounted() { },
  onShow() {
    this.api
      .post("systemUserInfo", {
        userId: this.userId,
        roomId: this.roomId,
      })
      .then((res) => {
        uni.setStorageSync("userInfoRoom", res.userInfo);
        this.roomUserInfo = res.userInfo;
      })
      .catch((e) => { });
  },
  methods: {
    toLookDetail(val) {
      uni.showToast({
        title: val,
        duration: 3000,
        icon: "none"
      });
    },
    init() {
      uni.showLoading({
        title: "加载中",
      });

      const now = new Date();
      const year = now.getFullYear(); // 年份，例如：2021
      const month = now.getMonth() + 1; // 月份，范围是0-11，需要+1，例如：1月为1
      const day = now.getDate(); // 日期，例如：31
      // const hours = now.getHours(); // 小时，24小时制，例如：23
      // const minutes = now.getMinutes(); // 分钟，例如：59
      // const seconds = now.getSeconds(); // 秒，例如：30
      this.api
        .post("eldersInfo", {
          userId: this.userId,
          // crateTime:
          //   year +
          //   "-" +
          //   month +
          //   "-" +
          //   day +
          //   " " +
          //   hours +
          //   ":" +
          //   minutes +
          //   ":" +
          //   seconds,
          // startTime: year + "-" + month + "-" + day + " " + "00:00:00",
          // endTime: year + "-" + month + "-" + day + " " + "23:59:59",
          // startTime: '2024-6-2 00:00:00',
          // endTime: '2024-6-2 23:59:59',
        })
        .then((res) => {
          this.lists = res.rows;
          uni.hideLoading();
        })
        .catch((e) => { });
      this.api
        .post("systemUserInfo", {
          userId: this.userId,
          roomId: this.roomId,
        })
        .then((res) => {
          uni.setStorageSync("userInfoRoom", res.userInfo);
          this.roomUserInfo = res.userInfo;
          this.roomInfo = res.roomInfo;
        })
        .catch((e) => { });

      this.api
        .get("buildUserInfo", {}, this.roomId)
        .then((res) => {
          this.butlerName = "";
          for (let i = 0; i < res.length; i++) {
            if (i == (res.length - 1)) {

              this.butlerName += res[i].userName;
            } else {
              this.butlerName += res[i].userName + ',';
            }
          }
        })
        .catch((e) => { });

      this.api
        .get("cameraInfo", {}, this.roomId)
        .then((res) => {
          this.camerainfos = res || {};
        })
        .catch((e) => { });
    },
    //处理警报
    alarm(val) {

      uni.setStorageSync("alertInfo", val);

      if (val.riskLevel == 'danger') {
        if (val.flag == '2') {
          this.show = true
        } else {
          uni.showToast({
            title: '请先查看回放',
            duration: 2000,
            icon: 'none'
          });
        }
      } else {

        this.show = true
      }

    },
    toInfo() {
      uni.navigateTo({
        url: "/pages/seniorManagement/elderlyInformation?type=edit",
      });
    },
    //人工处理
    toAlarmProcessing() {
      this.show = false;
      uni.navigateTo({
        url: "/pages/alarmCenter/alarmProcessing",
      });
    },
    //误报
    falseAlarm() {
      this.show = false;
      this.form = {
        id: uni.getStorageSync('alertInfo').action_id || uni.getStorageSync('alertInfo').action_id || uni.getStorageSync('alertInfo').actionId || uni.getStorageSync('alertInfo').id,
        status: '1',
        userId:uni.getStorageSync('alertInfo').userId
      }
      uni.showLoading({
        title: '提交中'
      });
      this.api
        .post("riskDeal", this.form)
        .then((res) => {
          uni.hideLoading();
          uni.showToast({
            title: '操作成功',
            duration: 2000
          });
          this.init();

        }).catch((e) => {
        })
    },
  },
};
</script>

<style lang="scss">
.building {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  //#f55a66 红  #ff9a04 黄  #28c770  绿
  background-image: linear-gradient(to bottom, #ff9a04, #f8f8f8 40%);

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    .content_head {
      padding: 24rpx;
      display: flex;
      padding: 32rpx 36rpx;
      color: #fff;
      position: relative;

      image {
        width: 120rpx;
        height: 120rpx;
        border-radius: 10rpx;
        margin-right: 28rpx;
      }

      .userInfo_cont {
        font-size: 40rpx;
        display: flex;
        flex-direction: column;
        justify-content: center;

        .btm {
          font-size: 26rpx;
          margin-top: 10rpx;
        }
      }

      .logout {
        position: absolute;
        top: 50%;
        right: 24rpx;
        transform: translateY(-50%);
      }
    }

    .content_middle {
      padding: 24rpx;
      display: flex;
      justify-content: space-between;

      .content_middle_item {
        width: 336rpx;
        border-radius: 16rpx;
        padding: 24rpx 32rpx;
        background: rgba(255, 255, 255, 0.3);
        display: flex;
        align-items: center;

        .content_middle_item_l {
          flex: 1;
          font-size: 26rpx;
          color: rgba(102, 102, 102, 1);
          overflow: hidden;

          >div {
            overflow: hidden;
            /* 确保超出容器的文本被裁剪 */
            white-space: nowrap;
            /* 确保文本在一行内显示 */
            text-overflow: ellipsis;
            /* 使用省略号表示文本溢出 */
          }

          .t {
            font-size: 30rpx;
            color: rgba(51, 51, 51, 1);
            margin-bottom: 20rpx;
          }
        }

        .content_middle_item_r {
          width: 76rpx;
          align-self: end;

          >image {
            width: 100%;
          }
        }
      }
    }

    .content_list {
      flex: 1;
      overflow-y: auto;
      background: #f5f5f5;
      border-radius: 30rpx;
      padding: 50rpx 24rpx;

      ::v-deep .u-steps-item__wrapper--column--dot {
        background: transparent;
      }

      ::v-deep .u-steps-item__line--column {
        top: 30rpx;
      }

      .equipment {
        ::v-deep.u-text__value--content {
          color: rgba(255, 153, 0, 1);
        }
      }

      .desc_one {
        padding: 24rpx;
        background: #fff;
        border-radius: 16rpx;
        font-size: 26rpx;

        .desc_one_item {
          display: flex;
          align-items: center;
          margin: 4rpx 0;

          .desc_one_item_o {
            width: 9rpx;
            height: 9rpx;
            border-radius: 50%;
            background: rgba(153, 153, 153, 1);
          }

          .desc_one_item_t {
            color: #333333;
            margin: 0 10rpx;
          }

          .desc_one_item_h {
            color: #999;
          }
        }
      }

      .content_two_list_item {
        width: 670rpx;
        margin: 24rpx auto 0;
        padding: 24rpx;
        border-radius: 16rpx;
        // box-shadow: 0 0 10rpx 10rpx rgba(0, 0, 0, 0.04);
        background: #fff;

        .content_two_list_item_o {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 17rpx;
          font-size: 34rpx;
          color: #999;

          .btns {
            padding: 8rpx 24rpx;
            color: #fff;
            background: rgba(255, 49, 65, 1);
            border-radius: 8rpx;
            font-size: 30rpx;
          }

          .warningBtn {
            background: rgba(255, 153, 0, 1);
          }
        }

        ::v-deep .u-text__value--content {
          padding: 4rpx 0;
        }

        .content_two_list_item_t {
          height: 230rpx;
          overflow: hidden;
          border-top: 1rpx solid rgba(238, 238, 238, 1);
          // border-bottom: 1rpx solid rgba(238, 238, 238, 1);
          padding: 24rpx 0;
          border-radius: 15rpx;

          >video {
            width: 100%;
            height: 100%;
          }

          >img {
            width: 100%;
            height: 100%;
          }
        }

        .content_two_list_item_h {
          color: rgba(153, 153, 153, 1);
          font-size: 30rpx;
        }
      }
    }
  }
}

.heightBuild {
  background-image: linear-gradient(to bottom, #f55a66, #f8f8f8 40%);
}

.defaultBuild {
  background-image: linear-gradient(to bottom, #28c770, #f8f8f8 40%);
}

::v-deep .u-modal__content {
  padding: 0;

  .modal_box {
    width: 100%;
    text-align: center;
    font-size: 34rpx;

    .modal_o {
      color: rgba(0, 0, 0, 0.5);
      padding-bottom: 64rpx;
    }

    .modal_t {
      color: rgba(255, 153, 0, 1);
      line-height: 56rpx;
      border-top: 1rpx solid #e6e6e6;
      line-height: 112rpx;
    }

    .modal_h {
      color: rgba(255, 153, 0, 1);
      line-height: 56rpx;
      border-top: 1rpx solid #e6e6e6;
      line-height: 112rpx;
    }

    .modal_f {
      border-top: 1rpx solid #e6e6e6;
      line-height: 112rpx;
    }
  }
}
</style>
