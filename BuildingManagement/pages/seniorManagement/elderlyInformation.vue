<!-- 长辈信息 -->
<template>
	<view class="elderlyInformations">
		<cu-custom bgColor="bg-white" isBack>
			<div slot="content" style="color: #333;font-size: 36rpx;">长辈信息</div>
		</cu-custom>
		<div class="content">
			<u--form labelPosition="top" labelWidth="auto" :model="userInfo" :rules="rules" ref="uForm">
				<div class="titles">基本信息</div>
				<u-form-item label="上传头像" prop="avatar" borderBottom ref="item1">
					<u-upload :fileList="fileList1" @afterRead="afterRead" uploadIcon="plus" @delete="deletePic"
						name="1" :maxCount="1"></u-upload>
				</u-form-item>
				<u-form-item label="用户姓名" prop="nickName" borderBottom>
					<u--input v-model="userInfo.nickName" placeholder="请输入用户姓名" border="none"></u--input>
				</u-form-item>

				<u-form-item label="性别" prop="birth" borderBottom @click="showSex= true">
					<div v-if="userInfo.sex=='0'">男</div>
					<div v-if="userInfo.sex=='1'">女</div>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>

				<u-form-item label="联系电话" prop="phonenumber" borderBottom>
					<u--input v-model="userInfo.phonenumber" type="tel" placeholder="请输入联系电话" border="none"></u--input>
				</u-form-item>

				<u-form-item label="用户楼栋" prop="buildingName" borderBottom @click="show = true;" ref="item1">
					<u--input v-model="userInfo.buildingName" disabled disabledColor="#ffffff" placeholder="请选择楼栋"
						border="none"></u--input>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>
				<u-form-item label="" prop="floorName" borderBottom @click="show2 = true;" ref="item1">
					<u--input v-model="userInfo.floorName" disabled disabledColor="#ffffff" placeholder="请选择楼层"
						border="none"></u--input>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>
				<u-form-item label="" prop="roomName" borderBottom @click="show3 = true;" ref="item1">
					<u--input v-model="userInfo.roomName" disabled disabledColor="#ffffff" placeholder="请选择房间"
						border="none"></u--input>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>

				<u-form-item label="生日" prop="birth" borderBottom @click="showCalendar = true">
					<u--input v-model="userInfo.birth" readonly placeholder="请选择日期" border="none"></u--input>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>
				<u-form-item label="家庭住址" prop="address">
					<u--textarea v-model="userInfo.address" placeholder="选择家庭住址" border="none"></u--textarea>

					<!-- <u-icon slot="right" name="arrow-right"></u-icon> -->
				</u-form-item>
				<div class="titles">其他信息</div>
				<u-form-item label="联系人姓名" prop="contactName" borderBottom>
					<u--input v-model="userInfo.contactName" placeholder="联系人姓名" border="none"></u--input>
				</u-form-item>
				<u-form-item label="联系人电话" type="tel" prop="contactPhonenumber">
					<u--input v-model="userInfo.contactPhonenumber" placeholder="联系人电话" border="none"></u--input>
				</u-form-item>
			</u--form>
		</div>
		<div class="foot">
			<u-button type="warning" text="提 交" @click="submit"></u-button>
			<cityPicker :column="column" :default-value="defaultValue" :mask-close-able="maskCloseAble"
				@confirm="confirm" @cancel="cancel" :visible="visible" />
		</div>

		<div>
			<u-picker keyName="name" :show="show" :columns="columns" @confirm="confirm1"
				@cancel="show = false"></u-picker>
			<u-picker keyName="name" :show="show2" :columns="columns2" @confirm="confirm2"
				@cancel="show2 = false"></u-picker>
			<u-picker keyName="name" :show="show3" :columns="columns3" @confirm="confirm3"
				@cancel="show3 = false"></u-picker>


				
			<u-datetime-picker @confirm="confirmTime" :show="showCalendar" @cancel="showCalendar = false" :maxDate="maxDate"
				:minDate="new Date(1920, 0, 1)" v-model="times" mode="date" :formatter="formatter"></u-datetime-picker>

				<u-picker keyName="name" :show="showSex" :columns="columns5" @confirm="confirm5"
				@cancel="showSex = false"></u-picker>
		</div>
	</view>
</template>

<script>
import cityPicker from '@/uni_modules/piaoyi-cityPicker/components/piaoyi-cityPicker/piaoyi-cityPicker';//省市区插件
export default {
	components: {
		cityPicker
	},
	data() {
		return {
			times: '',
			maxDate: +new Date(),
			visible: false,
			maskCloseAble: true,
			defaultValue: '',
			column: 3,
			userInfo: {
				nickName: '',
				phonenumber: '',
				birth: '',
				address: '',
				avatar: "",
				contactName: '',
				contactPhonenumber: '',
			},
			rules: {
				'nickName': {
					type: 'string',
					required: true,
					message: '请填写姓名',
					trigger: ['blur', 'change']
				},
				'birth': {
					type: 'string',
					required: true,
					message: '请填写生日',
					trigger: ['blur', 'change']
				},
				'address': {
					type: 'string',
					required: true,
					message: '请填写家庭住址',
					trigger: ['blur', 'change']
				},
				'contactName': {
					type: 'string',
					required: true,
					message: '请填写联系人姓名',
					trigger: ['blur', 'change']
				},
				'contactPhonenumber': {
					type: 'string',
					required: true,
					message: '请填写联系人电话',
					trigger: ['blur', 'change']
				},
			},

			fileList1: [],
			type: '',
			show: false,
			columns: [],
			show2: false,
			columns2: [],
			show3: false,
			columns3: [],
			showCalendar: false,
			showSex:false,
			columns5:[
                    ['男', '女']
                ],
		}
	},
	watch: {
	},
	onReady() {
		this.$refs.uForm.setRules(this.rules)

	},
	onLoad(e) {
		if (e.type) {
			this.type = 'edit'
			this.userInfo = uni.getStorageSync('userInfoRoom');
			if (this.userInfo.avatar) {
				this.fileList1.push({ url: this.userInfo.avatar })
			}
		} else {
			this.type = 'add'
		}
		this.initBuild();
	},
	mounted() {
	},
	methods: {
		confirm5(val){
			this.userInfo.sex =val.indexs[0];
			this.showSex = false;
		},
		formatter(type, value) {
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
		confirmTime(val) {
			var myDate = new Date(val.value);
			var year = myDate.getFullYear();
			var month = myDate.getMonth() + 1;
			var date = myDate.getDate();
			this.userInfo.birth = year + '-' + month + '-' + date;
			this.showCalendar = false;
		},
		confirm1(e) {
			if (this.userInfo.buildingId != e.value[0].id) {
				this.userInfo.floorName = '';
				this.userInfo.floorId = '';
				this.userInfo.roomId = '';
				this.userInfo.roomName = '';
			}
			this.userInfo.buildingId = e.value[0].id;
			this.userInfo.buildingName = e.value[0].name;
			this.initFloor();
			this.show = false;
		},
		confirm2(e) {
			if (this.userInfo.floorId != e.value[0].id) {
				this.userInfo.roomId = '';
				this.userInfo.roomName = '';
			}
			this.userInfo.floorId = e.value[0].id;
			this.userInfo.floorName = e.value[0].name;
			this.initRoom();
			this.show2 = false;
		},
		confirm3(e) {
			this.userInfo.roomId = e.value[0].id;
			this.userInfo.roomName = e.value[0].name;
			this.show3 = false
		},
		initBuild() {
			this.api
				.get("getBuildList", {})
				.then((res) => {
					this.columns = [res.rows];
				}).catch((e) => {
					uni.hideLoading();
				})
		},
		initFloor() {
			this.columns2 = [];
			this.api
				.get("getFloorList", {}, this.userInfo.buildingId)
				.then((res) => {
					this.columns2 = [res.rows];
				}).catch((e) => {
					uni.hideLoading();
				})
		},
		initRoom() {
			this.columns3 = [];
			this.api
				.get("getRoomList", {}, this.userInfo.floorId)
				.then((res) => {
					this.columns3 = [res.rows];
				}).catch((e) => {
					uni.hideLoading();
				})
		},
		submit() {
			this.$refs.uForm.validate().then(res => {
				uni.showLoading({
					title: '提交中'
				});
				if (this.type == 'edit') {
					this.api
						.put("eldersInfoSave", { ...this.userInfo, userName: this.userInfo.nickName, buildingId: '', "roleIds": [2] })
						.then((res) => {
							uni.navigateBack();
							setTimeout(() => {
								uni.hideLoading();
								uni.showToast({
									title: '提交成功',
									duration: 2000
								});
							}, 500);
						}).catch((e) => {
							uni.hideLoading();
						})
				} else {
					let data = {
						"userName": this.userInfo.nickName,
						"password": "admin123",
						"roleIds": [2]
					}
					this.api
						.post("eldersInfoSave", { ...this.userInfo, ...data, buildingId: '' })
						.then((res) => {
							uni.navigateBack();
							setTimeout(() => {
								uni.hideLoading();
								uni.showToast({
									title: '提交成功',
									duration: 2000
								});
							}, 500);
						}).catch((e) => {
							uni.hideLoading();
						})
				}

			}).catch(errors => {
				uni.$u.toast('校验失败')
			})

		},
		open() {
			this.visible = true
		},
		confirm(val) {
			this.userInfo.address = val.name;
			this.visible = false
		},
		cancel() {
			this.visible = false
		},
		//选择省市区
		bindPickerChange(val) {
		},
		// 删除图片
		deletePic(event) {
			this[`fileList${event.name}`].splice(event.index, 1)
			this.userInfo.avatar = '';
		},
		// 新增图片
		async afterRead(event) {
			// 当设置 multiple 为 true 时, file 为数组格式，否则为对象格式
			let lists = [].concat(event.file)
			let fileListLen = this[`fileList${event.name}`].length
			lists.map((item) => {
				this[`fileList${event.name}`].push({
					...item,
					status: 'uploading',
					message: '上传中'
				})
			})
			for (let i = 0; i < lists.length; i++) {
				const result = await this.uploadFilePromise(lists[i].url);
				this.userInfo.avatar = JSON.parse(result).url;
				let item = this[`fileList${event.name}`][fileListLen]
				this[`fileList${event.name}`].splice(fileListLen, 1, Object.assign(item, {
					status: 'success',
					message: '',
					url: result
				}))
				fileListLen++
			}
		},
		uploadFilePromise(url) {
			let _this = this;
			return new Promise((resolve, reject) => {
				let a = uni.uploadFile({
					url: _this.$updataUrl, // 仅为示例，非真实的接口地址
					filePath: url,
					name: 'file',
					header: {
						"Authorization": `Bearer ` + uni.getStorageSync('token')
					},
					formData: {
					},
					success: (res) => {
						setTimeout(() => {
							resolve(res.data)
						}, 1000)
					}
				});
			})
		},

		btn_click(e) {
		},
	}
}
</script>
<style lang="scss" scoped>
.elderlyInformations {
	position: absolute;
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	overflow-y: auto;
	background: #f8f8f8;

	::v-deep .cu_custom_temp {
		background: #fff;

		.cuIcon-back {
			color: #000;
		}
	}

	.content {
		flex: 1;
		overflow-y: auto;

		.titles {
			background: rgba(153, 153, 153, 1);
			background: #f5f5f5;
			font-size: 32rpx;
			line-height: 74rpx;
			padding: 0 32rpx;
		}

		::v-deep.u-form-item {
			padding: 0 32rpx;
			background: #fff;

			.u-form-item__body__left__content__label {
				color: rgba(102, 102, 102, 1);
				font-size: 30rpx;
			}

			.uni-input-input {
				font-size: 34rpx;
			}
		}
	}

	.foot {
		background: #fff;
		padding: 12rpx 24rpx;
	}
}
</style>