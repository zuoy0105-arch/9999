<!-- 长辈管理 -->
<template>
	<view class="buildList">
		<cu-custom bgColor="bg-white" isBack>
			<div slot="content" style="color: #333;font-size: 36rpx;">{{ floor_name }}</div>
			<div slot="right"></div>
		</cu-custom>
		<div class="content">

			<div class="content_list">
				<z-paging ref="paging" v-model="lists" @query="queryList" :fixed="false" show-refresher-when-reload>
					<div v-for="(item, index) in lists" :key="index" class="content_list_item" @click="toDetail(item)">
						<div class="content_list_item_l">

							<div class="l">
								<image mode="widthFix" src="../../static/imgs/build.svg"></image>
							</div>
							<div class="r">
								<div class="r_t">{{ item.room_name }}</div>
								<div>{{item.nick_name}}</div>
							</div>
						</div>
						<div class="content_list_item_r"
							>
							<div>
								
								<div class="color1" v-if="item.risk_level =='danger'">高等风险警报</div>
							<div class="color2" v-if="item.risk_level =='warning'">中等风险警报</div>
								<div style="color: rgba(153, 153, 153, 1);margin-top: 4rpx;">{{item.act_cn}}</div>
							</div>
							<u-icon name="arrow-right" color="#ccc" size="18"></u-icon>
						</div>
					</div>
				</z-paging>
			</div>
		</div>

	</view>
</template>

<script>
export default {
	data() {
		return {
			floor_id: '',
			floor_name: '',
			lists: []
		}
	},
	watch: {
	},
	onShow() {


	},
	onLoad(e) {
		this.floor_id = e.floor_id;
		this.floor_name = e.floor_name;
	},
	mounted() {


	},
	methods: {
		toDetail(val) {
			uni.navigateTo({
				url: '/pages/seniorManagement/detail?type=' + val.risk_level + '&userId=' + val.user_id + '&roomId=' + val.room_id
			});
		},
		//列表
		queryList(pageNo, pageSize) {

			if (pageNo == 1) {
				this.dataList = [];
			}
			this.api
				.get("floorRoomList", { //获取列表
					pageNum: pageNo,
					pageSize: pageSize,
				}, this.floor_id)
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
	}
}
</script>

<style lang="scss">
.buildList {
	position: absolute;
	width: 100%;
	height: calc(100% - 160rpx);
	display: flex;
	flex-direction: column;
	overflow: hidden;

	::v-deep .cu_custom_temp {
		background: #fff;

		.cuIcon-back {
			color: #000;
		}
	}

	.content {
		flex: 1;
		display: flex;
		flex-direction: column;
		overflow: hidden;


		.content_list {
			flex: 1;
			overflow: auto;

			.content_list_item {
				padding: 32rpx 24rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				background: #fff;
				border-top: 1rpx solid #f0f0f0;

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

						>image {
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
					>div {
						text-align: right;
						margin-right: 20rpx;
					}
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