<!-- 警报处理 -->
<template>
    <view class="alarmProcessing" :class="[
        levelType == 'danger' ? 'bg1' : '',
        levelType == 'danger' ? 'warning' : 'bg2',
    ]">
        <cu-custom bgColor="bg-white" isBack>
            <div slot="content" style="font-size: 36rpx">警报处理</div>
        </cu-custom>
        <div class="content">
            <u--form labelPosition="top" labelWidth="auto" :model="form" :rules="rules" ref="uForm">
                <u-form-item label="上传图片" prop="name" borderBottom ref="item1">
                    <u-upload :fileList="fileList1" @afterRead="afterRead" uploadIcon="plus" @delete="deletePic"
                        name="1" :maxCount="10"></u-upload>
                </u-form-item>

                <u-form-item label="上传附件" prop="name" borderBottom ref="item2" class="uploads"
                    v-if="levelType == 'danger'">
                    <lsj-upload ref="lsjUpload" childId="upload1" :width="width" :height="height" :option="option"
                        :size="size" :formats="formats" :debug="debug" :instantly="instantly" @uploadEnd="onuploadEnd"
                        @progress="onprogre" @change="change">
                        <!-- <view class="btn" :style="{ width: width, height: height }">选择附件</view> -->
                        <u-button type="primary" size="mini" text="选择附件"></u-button>
                    </lsj-upload>

                    <div style="width: 100%">
                        <div v-for="(item, index) in wxFiles" :key="index" class="uploadItem">
                            <div class="uploadItem_l">{{ item.name }}</div>

                            <u-icon name="checkbox-mark" color="#36a300" v-if="item.type == 'success'"></u-icon>
                            <u-icon name="info-circle-fill" color="#f00" v-else-if="item.type == 'fail'"></u-icon>
                            <u-loading-icon mode="circle" v-else></u-loading-icon>
                        </div>
                    </div>
                </u-form-item>

                <u-form-item label="处理结果" prop="remark" borderBottom>
                    <u--textarea v-model="form.remark" placeholder="请输入不少于 10 个字的描述" border="none"></u--textarea>
                </u-form-item>
            </u--form>
        </div>
        <div class="foot">
            <u-button :type="levelType == 'danger' ? 'error' : 'warning'" text="提 交" @click="submits"></u-button>
        </div>
    </view>
</template>

<script>
export default {
    components: {},
    data() {
        return {
            form: {
                id: "",
                remark: "",
                pictures: "",
                status: "2",
            },
            rules: {
                remark: {
                    type: "string",
                    required: true,
                    message: "请填写处理结果",
                    trigger: ["blur", "change"],
                },
            },

            fileList1: [],

            // 上传接口参数
            option: {
                // 上传服务器地址，需要替换为你的接口地址
                url: "", // 该地址非真实路径，需替换为你项目自己的接口地址
                // 上传附件的key
                name: "file",
                // 根据你接口需求自定义请求头,默认不要写content-type,让浏览器自适配
                header: {
                    Authorization: `Bearer ` + uni.getStorageSync("token"),
                },
                // 根据你接口需求自定义body参数
                formData: {},
            },
            // 选择文件后是否立即自动上传，true=选择后立即上传
            instantly: true,
            // 必传宽高且宽高应与slot宽高保持一致
            width: "180rpx",
            height: "60rpx",
            // 限制允许上传的格式，空串=不限制，默认为空
            formats: "",
            // 文件上传大小限制
            size: 30,
            // 文件数量限制
            count: 6,
            // 文件回显列表
            files: new Map(),
            // 微信小程序Map对象for循环不显示，所以转成普通数组，不要问为什么，我也不知道
            wxFiles: [],
            // 是否打印日志
            debug: true,

            // 演示用
            tabIndex: 0,
            list: [],
        };
    },
    watch: {},
    onReady() {
        this.$refs.uForm.setRules(this.rules);
    },
    onLoad(e) {
        this.option.url = this.$updataUrl;
        this.form.id =
            uni.getStorageSync("alertInfo").actionId ||
            uni.getStorageSync("alertInfo").id;
        this.levelType =
            uni.getStorageSync("alertInfo").riskLevel ||
            uni.getStorageSync("alertInfo").finalRiskType;
        this.form.userId = uni.getStorageSync("alertInfo").userId;
        console.log(this.form);
    },
    mounted() { },
    methods: {
        submits() {
            this.form.pictures = "";
            this.form.attachment = "";
            console.log(this.fileList1);
            for (let i = 0; i < this.fileList1.length; i++) {
                this.form.pictures += this.fileList1[i].url.url;
            }
            for (let i = 0; i < this.wxFiles.length; i++) {
                this.form.attachment += this.wxFiles[i].responseText.url;
            }
            // if (this.levelType == "danger" && !this.form.attachment) {
            //     uni.showToast({
            //         title: "请上传附件",
            //         duration: 2000,
            //         icon: "none",
            //     });
            //     return;
            // }

            this.$refs.uForm
                .validate()
                .then((res) => {
                    uni.showLoading({
                        title: "提交中",
                    });
                    this.api
                        .post("riskDeal", this.form)
                        .then((res) => {
                            uni.hideLoading();
                            uni.redirectTo({
                                url: "/pages/alarmCenter/result",
                            });
                            // console.log(res, '!!!111');
                        })
                        .catch((e) => { });
                })
                .catch((errors) => { });
        },
        //某文件上传结束回调(成功失败都回调)
        onuploadEnd(item) {
            // console.log(`${item.name}已上传结束，上传状态=${item.type}`);
            // 更新当前窗口状态变化的文件
            this.files.set(item.name, item);

            // ---可删除--演示上传完成后取服务端数据
            if (item["responseText"]) {
                // console.log('演示服务器返回的字符串JSON转Object对象');
                this.files.get(item.name).responseText = JSON.parse(item.responseText);
            }

            // 微信小程序Map对象for循环不显示，所以转成普通数组，
            // 如果你用不惯Map对象，也可以像这样转普通数组，组件使用Map主要是避免反复文件去重操作
            // #ifdef MP-WEIXIN

            // #endif
            this.wxFiles = [...this.files.values()];
            // 强制更新视图
            this.$forceUpdate();
            console.log(this.wxFiles, "aa??");
            // ---可删除--演示判断是否所有文件均已上传成功
            // let isAll = [...this.files.values()].find(item => item.type !== 'success');
            // if (!isAll) {
            //     console.log('已全部上传完毕');

            // }
            // else {
            // }
        },
        /**
         * 上传进度回调
         * 如果网页上md文档没有渲染出事件名称onprogre，请复制代码的小伙伴自行添加上哈，没有哪个事件是只(item)的
         * @param {Object} item 当前正在上传的文件
         */
        onprogre(item) {
            // 更新当前状态变化的文件
            this.files.set(item.name, item);

            // console.log('打印对象', JSON.stringify(this.files.get(item.name)));
            // 微信小程序Map对象for循环不显示，所以转成普通数组，不要问为什么，我也不知道
            // #ifdef MP-WEIXIN
            // #endif
            this.wxFiles = [...this.files.values()];

            // 强制更新视图
            this.$forceUpdate();
        },
        /**
         * 文件选择回调
         * @param {Object} files 已选择的所有文件Map集合
         */
        change(files) {
            // console.log('当前选择的文件列表：', JSON.stringify([...files.values()]));
            // 更新选择的文件
            this.files = files;
            // 强制更新视图
            this.$forceUpdate();

            // 微信小程序Map对象for循环不显示，所以转成普通数组，不要问为什么，我也不知道
            // #ifdef MP-WEIXIN
            // #endif
            this.wxFiles = [...this.files.values()];

            // ---可删除--演示重新定位覆盖层控件
            this.$nextTick(() => { });
        },
        // 移除某个文件
        clear(name) {
            // name=指定文件名，不传name默认移除所有文件
            this.$refs["lsjUpload" + this.tabIndex].clear(name);
        },
        // 删除图片
        deletePic(event) {
            this[`fileList${event.name}`].splice(event.index, 1);
        },
        // 新增图片
        async afterRead(event) {
            // 当设置 multiple 为 true 时, file 为数组格式，否则为对象格式
            let lists = [].concat(event.file);
            let fileListLen = this[`fileList${event.name}`].length;
            lists.map((item) => {
                this[`fileList${event.name}`].push({
                    ...item,
                    status: "uploading",
                    message: "上传中",
                });
            });
            for (let i = 0; i < lists.length; i++) {
                const result = await this.uploadFilePromise(lists[i].url);
                let item = this[`fileList${event.name}`][fileListLen];
                this[`fileList${event.name}`].splice(
                    fileListLen,
                    1,
                    Object.assign(item, {
                        status: "success",
                        message: "上传成功",
                        url: result,
                    })
                );
                fileListLen++;
            }
        },
        uploadFilePromise(url) {
            return new Promise((resolve, reject) => {
                let a = uni.uploadFile({
                    url: this.$updataUrl, // 仅为示例，非真实的接口地址
                    filePath: url,
                    name: "file",
                    header: {
                        Authorization: `Bearer ` + uni.getStorageSync("token"),
                    },
                    formData: {},
                    success: (res) => {
                        setTimeout(() => {
                            // console.log(res,'1111');
                            resolve(JSON.parse(res.data));
                        }, 1000);
                    },
                });
            });
        },
        btn_click(e) { },
    },
};
</script>
<style lang="scss" scoped>
.bg1 {
    background-image: linear-gradient(to bottom, #f55a66, #f8f8f8 40%);
}

.bg2 {
    background-image: linear-gradient(to bottom, #ff9a04, #f8f8f8 40%);
}

.alarmProcessing {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    // background-image: linear-gradient(to bottom, #ff9a04, #f8f8f8 40%); //#f55a66  #ff9a04

    .content {
        flex: 1;
        overflow-y: auto;
        padding-top: 50rpx;

        .uploads {
            ::v-deep.u-form-item__body__right__content__slot {
                flex-direction: column;
                align-items: self-start;

                .uploadItem {
                    display: flex;
                    align-items: center;

                    .uploadItem_l {
                        flex: 1;
                        margin-right: 20rpx;
                    }
                }
            }
        }

        ::v-deep.u-form-item {
            padding: 24rpx 32rpx;
            background: #fff;
            margin: 0 24rpx 50rpx;
            border-radius: 16rpx;

            .u-form-item__body__left__content__label {
                color: rgba(102, 102, 102, 1);
                font-size: 30rpx;
            }

            .uni-input-input {
                font-size: 34rpx;
            }

            .u-textarea {
                padding: 0;

                .uni-textarea-textarea {
                    font-size: 34rpx;
                }
            }
        }
    }

    .foot {
        background: #fff;
        padding: 12rpx 24rpx;
    }
}
</style>