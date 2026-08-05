<!-- 个人中心 -->
<template>
  <view class="components_theme">
    <view class='UCenter-bg'>
      <div class="header">{{userInfos.buildingName}}{{userInfos.floorName}}{{userInfos.roomName}}</div>

      <div class="userInfo">
        <image src="../../static/me/tx.png" alt="" />
        <div class="userInfo_cont">
          <div>长辈姓名:{{userInfos.userName || ''}}</div>
          <div class="btm">年龄：{{userInfos.age || ''}}</div>
        </div>
      </div>
    </view>
    <div>
      <u-cell-group style="background: #fff;margin: 8rpx 0;border-radius: 8rpx;">
        <u-cell title="用户协议" isLink @click="toUser"></u-cell>
        <u-cell title="隐私政策" isLink @click="toPrivacy"></u-cell>
      </u-cell-group>
    </div>
    <div class="components_theme_cont">
      <div class="components_theme_cont_top">
        <div class="components_theme_cont_top_l">
          <div class="components_theme_cont_top_item" :class="checkIndex == index ? 'active' : ''" @click="checkIndex = index" v-for="(item, index) in days" :key="index">
            <div class="t">{{ item.date }}</div>
            <div>{{ item.dayOfWeek }}</div>
          </div>
        </div>
        <div class="components_theme_cont_top_r" @click="openCalend">
          <u-icon color="#000" size="24" name="calendar"></u-icon>
          日历
          <u-icon color="#000" size="10" name="arrow-down-fill"></u-icon>

        </div>
      </div>
    </div>

    <div class="footBtn">
      <u-button type="warning" @click="show = true" text="退出登录"></u-button>
    </div>

    <div>

      <u-modal :show="show" title="操作提示" content="确定要退出登录吗？" show-cancel-button @confirm="outBtn" @cancel="show = false"></u-modal>
    </div>
    <div>
      <!-- <u-calendar :show="showCalendar" closeOnClickOverlay @confirm="confirm" @close="close" :maxDate="maxDate"
						:minDate="minDate"></u-calendar> -->

      <u-datetime-picker @confirm="confirm" :show="showCalendar" @cancel="showCalendar = false" :maxDate="maxDate" v-model="times" mode="date" :formatter="formatter"></u-datetime-picker>
    </div>
    <!-- <view style="height: 130rpx;width: 1rpx;"></view> -->
  </view>
</template>

<script>

export default {
  data () {
    return {
      maxDate: +new Date(),
      show: false,
      days: [],
      checkIndex: 0,
      showCalendar: false,
      times: +new Date(),
      userInfos: {},
    }
  },
  watch: {
  },
  onShow () {


  },
  mounted () {
    this.init();
    let a = +new Date();
    var now = new Date();
    var nowTime = now.getTime();
    var oneDayTime = 24 * 60 * 60 * 1000;
    for (var i = 0; i < 4; i++) {
      //显示周一
      var ShowTime = nowTime - i * oneDayTime;
      //                    var ShowTime = nowTime + (i+1)*oneDayTime ; 
      //初始化日期时间
      var myDate = new Date(ShowTime);
      var year = myDate.getFullYear();
      var month = myDate.getMonth() + 1;
      var date = myDate.getDate();

      let dates = month + "-" + date;
      var str
      if (i == '0') {
        str = '今日'
      } else {
        str = "周" + "日一二三四五六".charAt(myDate.getDay());
      }

      this.days.unshift({
        date: dates,
        dayOfWeek: str,
      });
    }

  },
  methods: {
    init () {
      this.api
        .get("userInfo", {}).then(ret => {
          this.userInfos = ret.user;
        })
        .catch((e) => {
          uni.hideLoading();
        })
    },
    formatter (type, value) {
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
    outBtn () {
      uni.clearStorage();
      uni.reLaunch({
        url: '/pages/logo/load'
      });
    },
    openCalend () {
      this.showCalendar = true
    },
    confirm (val) {
      this.days = [];
      var now = new Date(val.value);
      var nowTime = now.getTime();
      var oneDayTime = 24 * 60 * 60 * 1000;
      for (var i = 0; i < 4; i++) {
        //显示周一
        var ShowTime = nowTime - i * oneDayTime;
        //                    var ShowTime = nowTime + (i+1)*oneDayTime ; 
        //初始化日期时间
        var myDate = new Date(ShowTime);
        var year = myDate.getFullYear();
        var month = myDate.getMonth() + 1;
        var date = myDate.getDate();

        let dates = month + "-" + date;
        var str
        if (i == '0') {
          str = '今日'
        } else {
          str = "周" + "日一二三四五六".charAt(myDate.getDay());
        }

        this.days.unshift({
          date: dates,
          dayOfWeek: str,
        });
      }
      this.showCalendar = false;
    },
    close () {
      this.showCalendar = false;
    },
  }
}
</script>

<style lang="scss">
  ::v-deep .cu-custom {
    .cu-bar .content {
      width: calc(100% - 150rpx);
    }
  }
  .components_theme {
    position: absolute;
    width: 100%;
    height: calc(100% - 160rpx);
    display: flex;
    flex-direction: column;

    .UCenter-bg {
      padding: var(--status-bar-height) 0 0;
      background-image: linear-gradient(to bottom, #ff9900, #fdb13f 430rpx);
      // padding-top: 44rpx;
      height: 430rpx;

      .header {
        padding-top: 44rpx;
        color: #fff;
        font-size: 36rpx;
        text-align: center;
        line-height: 88rpx;
      }

      .userInfo {
        display: flex;
        padding: 30rpx;
        color: #fff;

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
      }
    }

    .components_theme_cont {
      background: #fff;
      flex: 1;
      border-radius: 40rpx 40rpx 0 0;
      padding: 24rpx;

      .components_theme_cont_top {
        display: flex;

        .components_theme_cont_top_l {
          background: #fffbf5;
          border-radius: 20rpx;
          flex: 1;
          //display: flex;
          overflow: hidden;
          overflow-x: auto;

          .components_theme_cont_top_item {
            width: 157rpx;
            height: 112rpx;
            display: inline-block;
            //flex-direction: column;
            align-items: center;
            //justify-content: c//enter;
            border-radius: 20rpx;
            font-size: 32rpx;
            color: #333;
            padding-top: 10rpx;

            .t {
              font-size: 24rpx;
              color: #999;
              margin-bottom: 10rpx;
            }

            > div {
              text-align: center;
            }
          }

          .active {
            background: #ff9900;
            color: #fff;

            .t {
              color: rgba(225, 225, 225, 0.8);
            }
          }
        }

        .components_theme_cont_top_r {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-left: 24rpx;
          justify-content: center;
          color: #000;
          font-size: 24rpx;
        }
      }
    }

    .footBtn {
      background: #fff;
      padding: 36rpx 48rpx;
      // margin-bottom: 30rpx;
    }
  }
</style>