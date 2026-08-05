<template>
	<view class="body">
		<index v-if="PageCur == 'index'"></index>
		<me v-if="PageCur == 'me'" ref="me"></me>

	
		<view class="box" style="z-index: 9999;">
			<view class="cu-bar tabbar bg-white shadow foot">
				<view class="action" @click="NavChange" data-cur="index">
					<view class='cuIcon-cu-image'>
						<image v-if="PageCur == 'index'" src="../../static/tabBar/tab1.svg"></image>
						<image v-if="PageCur != 'index'" src="../../static/tabBar/tab1_1.svg"></image>
					</view>
					<view :class="PageCur == 'index' ? 'color_main' : 'text-gray'">监控</view>
				</view>

				<view class="action" @click="NavChange" data-cur="me">
					<view class='cuIcon-cu-image'>
						<image v-if="PageCur == 'me'" src="../../static/tabBar/tab2.svg"></image>
						<image v-if="PageCur != 'me'" src="../../static/tabBar/tab2_1.svg"></image>
					</view>
					<view :class="PageCur == 'me' ? 'color_main' : 'text-gray'">简报</view>
				</view>
			</view>
		</view>

	</view>
</template>

<script>
import index from "./index.vue";	//监控
import me from "./me.vue";	//简报
export default {
	components: {
		index,
		me
	},
	data() {
		return {
			PageCur: 'index',

			message: '2',
			openId: '',
			access_token: '',

			tip: "我是提示",
			duration: 1

		};
	},
	created() {

	},
	onShow(){
		if(this.$refs.me){
			// this.$refs.me.init();
		}
	},
	onLoad() {
	},
	methods: {
	
		NavChange: function (e) {
			this.PageCur = e.currentTarget.dataset.cur;

			if (this.PageCur == 'index') {
				// document.title = '首页'
			} else if (this.PageCur == 'component') {
				// document.title = '积分商城'
			} else if (this.PageCur == 'cases') {
				// document.title = '宅家学'
			} else if (this.PageCur == 'news') {
				// document.title = '文章资讯'
			} else if (this.PageCur == 'me') {
				// document.title = '个人中心'
			}

		
		},
		NavChange_xd: function () {
			uni.navigateTo({
				url: 'publish',
				animationType: 'slide-in-bottom',
				animationDuration: 200
			});
		}
	}
}
</script>

<style lang="scss">
// .body{
// 	height: 100vh;
// }
.color_main{
	color:#ff9900;
}
.box {
	// margin: 40rpx 0;
}

.box view.cu-bar {
	margin-top: 40rpx;
}

.logo_btn {
	width: 38*2rpx;
	height: 38*2rpx;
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
.cu-bar.tabbar .action{
	font-size: 28rpx;
	.cuIcon-cu-image{
		image{
			width: 48rpx;
			margin-bottom:10rpx;
		}
	}
}
</style>
