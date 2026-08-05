<!-- 长辈管理 -->
<template>
  <view class="building">
    <cu-custom bgColor="bg-white" :isBack="false">
      <div slot="content" style="color: #333;font-size: 36rpx;">长辈管理</div>
    </cu-custom>
    <div class="content">
      <div class="content_head">
        <u-search :showAction="true" bgColor="#fff" placeholder="请输入长辈名字" height="72rpx" v-model="nickName" @search="searchList" @custom="searchList" actionText="搜索"></u-search>
      </div>
      <div class="content_list">
        <z-paging ref="paging" v-model="lists" @query="queryList" :fixed="false" show-refresher-when-reload>
          <div v-for="(item, index) in lists" :key="index" class="content_list_item" @click="toDetail(item)">
            <div class="content_list_item_l">

              <div class="l">
                <image mode="widthFix" src="../../static/imgs/build.svg"></image>
              </div>
              <div class="r">
                <div class="r_t">{{ item.nickName }}</div>
                <div>{{ item.roomName }}</div>
              </div>
            </div>
            <div class="content_list_item_r">

              <div class="color1" v-if="item.finalRiskType =='danger'">高风险长辈</div>
              <div class="color2" v-if="item.finalRiskType =='warning'">中风险长辈</div>
              <div class="color3" v-if="item.finalRiskType =='normal'">无风险长辈</div>
              <u-icon name="arrow-right" color="#ccc" size="18" style="margin-left: 20rpx;"></u-icon>
            </div>
          </div>
        </z-paging>
      </div>
    </div>

  </view>
</template>

<script>
export default {
  data () {
    return {
      nickName: '',
      lists: []
    }
  },
  watch: {
  },
  onShow () {


  },
  mounted () {



  },
  methods: {
    searchList () {
      this.$refs.paging.reload();
    },
    toDetail (val) {
      uni.navigateTo({
        url: '/pages/seniorManagement/detail?type=' + val.finalRiskType + '&userId=' + val.userId + '&roomId=' + val.roomId
      });
    },
    //列表
    queryList (pageNo, pageSize) {

      if (pageNo == 1) {
        this.dataList = [];
      }
      this.api
        .post("eldersRiskDeal", { //获取列表
          pageNum: pageNo,
          pageSize: pageSize,
          nickName: this.nickName
        }, {
          pageNum: pageNo,
          pageSize: pageSize,
        })
        .then((res) => {
          this.$refs.paging.complete(res.rows);

        }).catch((e) => {
          this.$refs.paging.complete(false);
        })
    },
    init () {
      this.$refs.paging.reload();
      // this.api
      //   .get("riskHead", {}).then(res => {

      //   })
      //   .catch((e) => {
      //   });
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
        ::v-deep .u-search {
          background: #fff;
          border-radius: 15rpx;

          .u-search__action--active {
            font-size: 24rpx;
            color: rgba(255, 255, 255, 1);
            background: rgba(255, 153, 0, 1);
            width: 105rpx;
            text-align: center;
            line-height: 52rpx;
            border-radius: 16rpx;
            margin-right: 6rpx;
          }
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
              height: 72rpx;
              text-align: center;
              margin-right: 24rpx;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;

              > image {
                width: 80%;
              }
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
            color: rgba(40, 199, 111, 1);

            //rgba(255, 49, 65, 1)
          }

          .wran {
            color: rgba(255, 153, 0, 1);
          }

          .errors {
            color: rgba(255, 49, 65, 1);
          }
        }
      }
    }
  }
</style>