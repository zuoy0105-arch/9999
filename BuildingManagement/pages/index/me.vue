<!-- 楼栋管理 -->
<template>
  <view class="building">
    <cu-custom bgColor="bg-white" :isBack="false">
      <div slot="content" style="color: #333;font-size: 36rpx;">楼栋管理</div>
      <div slot="right" style="margin-right: 32rpx;"><u-icon name="search" color="#000" size="28"></u-icon></div>
    </cu-custom>
    <div class="content">
      <div class="content_head">
        <image src="../../static/me/tx.png" alt="" />
        <div class="userInfo_cont">
          <div>{{ userInfo.userName }}</div>
          <div class="btm">楼管编号：{{ userInfo.userId }}</div>
        </div>
        <div class="logout" @click="show = true">退出</div>
      </div>
      <div>
        <u-cell-group style="background: #fff;margin: 8rpx 0;border-radius: 8rpx;">
          <u-cell title="用户协议" isLink @click="toUser"></u-cell>
          <u-cell title="隐私政策" isLink @click="toPrivacy"></u-cell>
        </u-cell-group>
      </div>
      <div class="content_list">
        <z-paging ref="paging" v-model="lists" @query="queryList" :fixed="false" show-refresher-when-reload>
          <div v-for="(item, index) in lists" :key="index" class="content_list_item" @click="toList(item)">
            <div class="content_list_item_l">

              <div class="l">{{ index + 1 }}</div>
              <div class="r">
                <div class="r_t">{{ item.floor_name }}</div>
                <div>共有{{ index + 1 }}个房间</div>
              </div>
            </div>
            <div class="content_list_item_r" :class="[item.dict_type == 'warning' ? 'warning' : '']">
              {{ item.dict_type == 'danger' ? '高风险预警' : '' }}{{ item.dict_type == 'warning' ? '中风险预警' : ''
							}}
              <u-icon name="arrow-right" color="#ccc" size="18" style="margin-left: 20rpx;"></u-icon>
            </div>
          </div>
        </z-paging>
      </div>
    </div>
    <div>
      <u-modal :show="show" title="操作提示" content="确定要退出登录吗？" show-cancel-button @confirm="outBtn" @cancel="show = false"></u-modal>
    </div>

  </view>
</template>

<script>
export default {
  data () {
    return {
      userInfo: {},
      show: false,
      lists: []
    }
  },
  watch: {
  },
  onShow () {


  },
  onLoad () {
  },
  mounted () {
  },
  methods: {
    toPrivacy () {
      uni.navigateTo({
        url: '/pages/logo/privacy'
      });
    },
    toUser () {
      uni.navigateTo({
        url: '/pages/logo/user'
      });
    },
    //列表
    queryList (pageNo, pageSize) {

      if (pageNo == 1) {
        this.dataList = [];
      }
      this.api
        .get("floorList", { //获取列表
          pageNum: pageNo,
          pageSize: pageSize,
        }, this.type)
        .then((res) => {
          // let arr = this.dataList.concat(res.items)
          this.$refs.paging.complete(res.rows);
          // if (res.items.length == 0) {
          // 	this.$refs.paging.complete();
          // }
        }).catch((e) => {
          this.$refs.paging.complete(false);
        })
    },
    init () {
      this.$refs.paging.reload();
      this.userInfo = uni.getStorageSync('user_login_info');
      // this.api
      //   .get("riskHead", {}).then(res => {

      //   })
      //   .catch((e) => {
      //   });
    },
    toList (val) {
      uni.navigateTo({
        url: '/pages/buildingManagement/buildList?floor_id=' + val.floor_id + '&floor_name=' + val.floor_name

      });
    },
    outBtn () {
      uni.clearStorage();
      uni.reLaunch({
        url: '/pages/logo/load'
      });
    },

  }
}
</script>

<style lang="scss">
  .building {
    position: absolute;
    width: 100%;
    height: calc(100% - 160rpx);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background-image: linear-gradient(to bottom, #ff9a04, #f8f8f8 40%);

    .content {
      padding: 24rpx;
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .content_head {
        display: flex;
        padding: 32rpx 36rpx;
        color: #000;
        border-radius: 16rpx;
        background: #fff;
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
          color: rgba(51, 51, 51, 1);

          .btm {
            font-size: 26rpx;
            color: rgba(102, 102, 102, 1);
            margin-top: 10rpx;
          }
        }

        .logout {
          position: absolute;
          top: 50%;
          right: 24rpx;
          transform: translateY(-50%);
          width: 103rpx;
          text-align: center;
          line-height: 52rpx;
          color: #fff;
          background: rgba(255, 153, 0, 1);
          border-radius: 8rpx;
          font-size: 24rpx;
        }
      }

      .content_list {
        flex: 1;
        overflow: auto;

        .content_list_item {
          border-radius: 16rpx;
          padding: 32rpx 24rpx;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
          margin-top: 30rpx;

          .content_list_item_l {
            display: flex;
            align-items: center;

            .l {
              background: #fff0db;
              border-radius: 16rpx;
              width: 72rpx;
              line-height: 72rpx;
              text-align: center;
              font-family: 'Helvetica Condensed';
              font-size: 46rpx;
              font-weight: 700;
              margin-right: 24rpx;
            }

            .r {
              font-size: 26rpx;
              color: rgba(153, 153, 153, 1);

              .r_t {
                font-size: 34rpx;
                margin-bottom: 4rpx;
                color: rgba(51, 51, 51, 1);
              }
            }
          }

          .content_list_item_r {
            display: flex;
            align-items: center;
            font-size: 30rpx;
            color: rgba(255, 49, 65, 1);
            //rgba(255, 49, 65, 1)
          }

          .warning {
            color: rgba(255, 153, 0, 1);
          }
        }
      }
    }
  }
</style>