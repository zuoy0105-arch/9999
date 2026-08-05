<template>
	<view>
		<!-- <view class="text-calss">点击位置：{{ click_location }}</view> -->
		<view class="menu-view">
			<view class="content-view">
				<view class="one-view-view">
					<button class="one-view" @click="Change('right')" hover-class="bgs"
						:style="{ transform: 'rotate(15deg) skewY(10deg)' }"></button>
					<button class="one-view" @click="Change('down')" hover-class="bgs"
						:style="{ transform: 'rotate(105deg) skewY(10deg)' }"></button>
					<button class="one-view" @click="Change('left')" hover-class="bgs"
						:style="{ transform: 'rotate(195deg) skewY(10deg)' }"></button>
					<button class="one-view" @click="Change('top')" hover-class="bgs"
						:style="{ transform: 'rotate(285deg) skewY(10deg)' }"></button>
				</view>
				<!-- 方向 -->
				<view class="two-view">
					<view class="img-view" style="transform: rotate(22.5deg);">
						<view class="img-view-child">
							<image src="../../static/imgs/xiangshang.png" class="calss-img1"></image>
						</view>
					</view>

					<view class="img-view" style="transform: rotate(112.5deg);">
						<view class="img-view-child">
							<image src="../../static/imgs/xiangshang.png" class="calss-img1"></image>
						</view>
					</view>

					<view class="img-view" style="transform: rotate(202.5deg);">
						<view class="img-view-child">
							<image src="../../static/imgs/xiangshang.png" class="calss-img1"></image>
						</view>
					</view>
					<view class="img-view" style="transform: rotate(292.5deg);">
						<view class="img-view-child">
							<image src="../../static/imgs/xiangshang.png" class="calss-img1"></image>
						</view>
					</view>
				</view>
				<view class="start-view" @click.stop="Change('center')" hover-class="bgs2">
					<div>开启</div>
					<div>隐私模式</div>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
export default {
	data() {
		return {
			videoType: true,
			click_location: ''
		}
	},
	onLoad: function () {
	},
	methods: {
		Change(e) {
			switch (e) {
				case 'right_top':
					break;
				case 'right':
					break;
				case 'right_down':
					break;
				case 'down':
					break;
				case 'left_top':
					break;
				case 'left_down':
					break;
				case 'top':
					break;
				case 'left':
					break;
				case 'start_video':
					this.videoType = !this.videoType;
					break;
			}
			this.click_location = e;
			this.$emit('btn_click', e)
		}
	}
}
</script>

<style lang="scss">
.text-calss {
	width: 100%;
	padding: 50rpx;
}

button {
	padding-left: 0;
	padding-right: 0;
	background-color: transparent;
	border: 0;
	border-radius: 0;
	overflow: visible;
}

button::after {
	border: none;
}

.menu-view {
	width: 100%;
}

.content-view {
	position: relative;
	width: 368rpx;
	height: 368rpx;
	border-radius: 50%;
	margin: auto;
	transform: rotate(22.5deg);
	overflow: hidden;
	background-image: radial-gradient(circle at top left, #e6e6e6, #fefefe);
}

.two-view {
	position: absolute;
	left: 0;
	top: 0;
	width: 100%;
	height: 100%;
	z-index: 1;
	overflow: hidden;
}

.one-view-view {
	position: absolute;
	left: 0;
	top: 0;
	width: 100%;
	height: 100%;
	overflow: hidden;
	z-index: 2;
}



.one-view {
	width: 368rpx;
	height: 368rpx;
	position: absolute;
	left: 50%;
	top: -50%;
	transform-origin: 0% 100%;
}

.img-view {
	width: 200rpx;
	height: 200rpx;
	position: absolute;
	left: 50%;
	top: 0;
	transform-origin: 0% 100%;
	overflow: hidden;
}

.img-view .img-view-child {
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	transform: rotate(45deg) translate(0px, -11%);

	&:hover {
		background: red;
	}
}

.img-view .img-view-child .calss-img1 {
	width: 35rpx;
	height: 35rpx;
}

.img-view .img-view-child .calss-img2 {
	width: 25rpx;
	height: 25rpx;
}

.start-view {
	width: 200rpx;
	height: 200rpx;
	border-radius: 50%;
	position: absolute;
	left: 50%;
	top: 50%;
	transform: translate(-50%, -50%) rotate(-22.5deg);
	z-index: 3;
	display: flex;
	font-size: 28rpx;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background: #fff;
}

.content-view .start-view image {
	width: 100rpx;
	height: 100rpx;
}

.bgs {
	background: #fff;
}

.bgs2 {
	background-image: radial-gradient(circle at top left, #e6e6e6, #fefefe);
}
</style>
