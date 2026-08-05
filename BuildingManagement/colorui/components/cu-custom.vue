<template>
	<view class="cu_custom_temp">
		<div style="height: var(--status-bar-height);"></div>
		<view class="cu-custom" :style="[{height: '88rpx'}]">
			<!-- <image class="topBg" src="../../static/index/top_bgp.png"></image> -->
			<view class="cu-bar" :style="style" :class="[bgImage!=''?'none-bg text-white bg-img':'',bgColor]">
				<view class="action" @click="BackPage" v-if="isBack">
					<text class="cuIcon-back"></text>
					<slot name="backText"></slot>
				</view>
				<view v-else></view>
				<view class="content" :style="[{top:StatusBar + 'px'}]">
					<slot name="content"></slot>
				</view>
				<view class="action_r" >
					<slot name="right" ></slot>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				StatusBar: this.StatusBar,
				CustomBar: this.CustomBar
			};
		},
		name: 'cu-custom',
		computed: {
			style() {
				var StatusBar= this.StatusBar;
				var CustomBar= this.CustomBar;
				var style = `height:88rpx;`;
			
				return style
			}
		},
		props: {
			bgColor: {
				type: String,
				default: ''
			},
			isBack: {
				type: [Boolean, String],
				default: false
			},
			bgImage: {
				type: String,
				default: ''
			},
		},
		methods: {
			BackPage() {
				var pages = getCurrentPages(); //当前页面栈
				var beforePage = pages[pages.length - 2]; //获取上一个页面实例对象
				console.log(beforePage);
				if(beforePage){
					uni.navigateBack();
				}else{
					uni.reLaunch({
						url: '/pages/index/tabbar'
					})
				}
				
			}
		}
	}
</script>

<style lang="scss" scoped>
.topBg{
	position: absolute;
	left: 0;
	top:0;
	width: 100%;
	height:100%;
}
</style>
