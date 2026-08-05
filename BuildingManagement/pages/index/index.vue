<!-- 风险面板 -->
<template>
  <view class="page-all">
    <!-- <cu-custom bgColor="bg-white" :isBack="false">
			<div slot="content" style="color: #333;font-size: 36rpx;">风险面板</div>
			<div slot="right"><u-icon name="search" color="#000" size="28"></u-icon></div>
		</cu-custom> -->
    <div class="content">
      <div class="content_one">
        <div class="content_one_head">
          <div></div>
          <div style="color: #333;font-size: 36rpx;">风险面板</div>
          <div><u-icon name="search" color="#000" size="28"></u-icon></div>
        </div>
        <div class="content_one_cont">
          <div class="content_one_t">
            <div class="line"></div>风险数据统计
          </div>
          <div class="content_one_b">
            <div v-for="(item, index) in list" :key="index" class="content_one_b_item">
              <div class="t">{{ item.number }}</div>
              <div>{{ item.name }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="content_two">
        <u-tabs :list="list1"  :activeStyle="activeStyle" lineColor="#FF9900" @click="tabChange"></u-tabs>
        <div class="content_two_list">
          <z-paging ref="paging" v-model="lists" @query="queryList" :fixed="false" show-refresher-when-reload>
            <div v-for="(item, index) in lists" :key="index" class="content_two_list_item" :class="item.finalRiskType == 'warning' ? 'warning' : ''">

              <div v-if="item.finalActEn == 'camera offline'" class="sound_item">
                <div class="sound_item_l">
                  <image src="../../static/imgs/sound.svg" alt="" />
                  <div class="sound_item_l_t">
                    <div class="tit">设备故障</div>
                    <div>{{ item.roomName }}</div>
                  </div>
                </div>
                <div class="btns warningBtn" @click.stop="">立即处理</div>
              </div>
              <div v-else>
                <div class="content_two_list_item_o" @click="toDetail(item)">

                  <div class="color1" v-if="item.finalRiskType == 'danger'">{{ item.roomName }}高等风险警报
                  </div>
                  <div class="color2" v-if="item.finalRiskType == 'warning'">{{ item.roomName }}中等风险警报
                  </div>

                  <div class="btns" :class="item.finalRiskType == 'warning' ? 'warningBtn' : ''" v-if="item.dealStatus == '0'" @click.stop="handle(item)">解除报警</div>
                  <div class="btns" v-if="item.dealStatus == '1'" style="background: #999;">处理完毕</div>
                  <div class="btns" v-if="item.dealStatus == '2'" style="background: #999;">误触</div>
                </div>
                <div class="content_two_list_item_t" @click="showVideo =true;item.flag='2';">
                  <image src="../../static/imgs/29.png" style="width:100%;height: 100%;" alt="" />
                  <!-- <video id="myVideo"
										src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" enable-danmu
										danmu-btn controls></video> -->

                </div>
                <div class="content_two_list_item_h" @click="toDetail(item)">{{ item.finalActCn }}</div>
              </div>
            </div>
          </z-paging>
        </div>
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
      <u-modal :show="showVideo" :showConfirmButton="false" closeOnClickOverlay @close="showVideo=false">
        <view class="slot-content">
          <video id="myVideo" src="http://awakeai.tpddns.cn:45000/1/1/playlist.m3u8" :autoplay="true" :controls="false"></video>
        </view>
      </u-modal>
    </div>
  </view>
</template>

<script>
export default {
  components: {
  },
  data () {
    return {
      showVideo: false,
      type: '0',
      show: false,
      activeStyle: {
        color: '#FF9900',
      },
      lists: [],
      list: [{
        name: '长辈总数',
        number: '0'
      }, {
        name: '高级风险',
        number: '0'
      }, {
        name: '中级风险',
        number: '0'
      },],
      list1: [{
        name: '全部',
         type:"0"
      },
      {
        name: '高风险报警',
        type:"2"
      },
      {
        name: '中风险报警',
        type:"1"
      },],
    }
  },
  watch: {
  },
  onShow(){
    
  },
  onReady () {
  },
  onLoad () {
  },
  mounted () {
  },
  methods: {

    //人工处理
    toAlarmProcessing () {
      this.show = false;
      uni.navigateTo({
        url: "/pages/alarmCenter/alarmProcessing"
      });
    },
    //误报
    falseAlarm () {
      this.show = false;
      this.form = {
        id: uni.getStorageSync('alertInfo').action_id || uni.getStorageSync('alertInfo').actionId,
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
          // uni.redirectTo({
          //   url: "/pages/alarmCenter/result"
          // });

        }).catch((e) => {
        })
    },
    //初始化
    init () {
      this.$refs.paging.reload();
      this.api
        .get("riskHead", {}).then(res => {
          this.list[0].number = res.sum || 0;
          this.list[1].number = res.heightRisk || 0;
          this.list[2].number = res.midRisk || 0;
        })
        .catch((e) => {
        });
    },
    //列表
    queryList (pageNo, pageSize) {

      if (pageNo == 1) {
        this.dataList = [];
      }
      this.api
        .get("riskList", { //获取列表
          pageNum: pageNo,
          pageSize: pageSize,
        }, this.type)
        .then((res) => {
          this.$refs.paging.complete(res.rows);

        }).catch((e) => {
          // this.$refs.paging.complete(false);
        })
    },
    //处理警报
    handle (val) {
      uni.setStorageSync('alertInfo', val);
      if(val.finalRiskType == 'danger'){
        if(val.flag =='2'){
        this.show = true
      }else{
        uni.showToast({
          title: '请先查看回放',
          duration: 2000,
          icon:'none'
        });
      }
      }else{
       
        this.show = true
      }
    },
    toDetail (val) {
      uni.navigateTo({
        url: '/pages/seniorManagement/detail?type=' + val.finalRiskType + '&userId=' + val.userId + '&roomId=' + val.roomId
      });
    },
    btn_click (e) {
    },
    tabChange (item) {
      this.type = item.type;
      this.$refs.paging.reload();
    },
  }
}
</script>
<style lang="scss" scoped>
  .page-all {
    position: absolute;
    width: 100%;
    height: calc(100% - 150rpx);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    // background-image: linear-gradient(to bottom, #ff9a04, #f8f8f8 40%);

    .content {
      flex: 1;
      overflow: hidden;
      display: flex;
      flex-direction: column;

      .content_one {
        // background: #fff;
        background-image: url('../../static/imgs/Group6.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;
        margin: 0 auto -20rpx;
        width: 750rpx;
        // height: 460rpx;
        border-radius: 16rpx;
        padding: 0 32rpx;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: #333;

        .content_one_head {
          margin: var(--status-bar-height) 0 80rpx;
          line-height: 60upx;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .content_one_cont {
          background-image: url('../../static/imgs/Group7.png');
          background-size: 100% 100%;
          background-repeat: no-repeat;
          padding: 28rpx 0 50rpx;

          .content_one_t {
            padding: 0 24rpx;
            display: flex;
            align-items: center;
            font-size: 32rpx;

            .line {
              margin-right: 8rpx;
              width: 6rpx;
              height: 30rpx;
              border-radius: 30rpx;
              background: #fe7e07;
            }
          }

          .content_one_b {
            padding: 0 24rpx;
            display: flex;
            font-size: 28rpx;

            .content_one_b_item {
              display: flex;
              flex-direction: column;
              align-items: center;
              flex: 1;
              text-align: center;

              .t {
                font-size: 48rpx;
                margin: 32rpx 0 12rpx;
              }
            }
          }
        }
      }

      .content_two {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        // background: #f6f6f6;
        background-image: url('../../static/imgs/Group27.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;
        border-radius: 15rpx;
        margin-top: -20rpx;

        ::v-deep .u-tabs {
          width: 492rpx;
          margin: 0 auto;
        }

        .content_two_list {
          flex: 1;
          overflow: hidden;
          padding-bottom: 20rpx;

          .content_two_list_item {
            width: 702rpx;
            margin: 24rpx auto 0;
            padding: 24rpx;
            border-radius: 16rpx;
            box-shadow: 0 0 10rpx 10rpx rgba(0, 0, 0, 0.04);

            .content_two_list_item_o {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding-bottom: 17rpx;
              color: #999;
              font-size: 34rpx;

              .btns {
                padding: 8rpx 24rpx;
                color: #fff;
                background: rgba(
                  255,
                  49,
                  65,
                  1
                ); //rgba(153, 153, 153, 1) 处理完毕颜色
                border-radius: 8rpx;
                font-size: 30rpx;
              }

              .warningBtn {
                background: rgba(255, 153, 0, 1);
              }
            }

            .content_two_list_item_t {
              width: 654rpx;
              height: 230rpx;
              overflow: hidden;
              border-top: 1rpx solid rgba(238, 238, 238, 1);
              // border-bottom: 1rpx solid rgba(238, 238, 238, 1);
              padding: 24rpx 0;
              border-radius: 15rpx;

              > video {
                width: 100%;
                height: 100%;
              }
            }

            .content_two_list_item_h {
              color: rgba(153, 153, 153, 1);
              font-size: 30rpx;
            }

            .sound_item {
              display: flex;
              justify-content: space-between;
              align-items: center;

              .sound_item_l {
                flex: 1;
                display: flex;
                align-items: center;

                > image {
                  width: 72rpx;
                  height: 72rpx;
                  margin-right: 24rpx;
                }

                .sound_item_l_t {
                  color: rgba(153, 153, 153, 1);
                  font-size: 26rpx;

                  .tit {
                    color: rgba(51, 51, 51, 1);
                    font-size: 34rpx;
                  }
                }
              }

              .btns {
                padding: 8rpx 24rpx;
                color: #fff;
                background: rgba(
                  255,
                  49,
                  65,
                  1
                ); //rgba(153, 153, 153, 1) 处理完毕颜色
                border-radius: 8rpx;
                font-size: 30rpx;
              }

              .warningBtn {
                background: rgba(255, 153, 0, 1);
              }
            }
          }

          .warning {
            .content_two_list_item_o {
              color: rgba(255, 153, 0, 1);

              .btns {
                background: rgba(255, 153, 0, 1);
              }
            }
          }
        }
      }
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
  }
</style>