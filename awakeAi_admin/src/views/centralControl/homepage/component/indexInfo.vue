<template>
    <div class="containers">
        <div class="containers_one">
            <div class="containers_one_tit">长辈管理</div>
            <div class="containers_one_back" @click="onClose">控制板</div>
            <div class="containers_one_info"> <span class="el-icon-arrow-right"></span> 周国华的资料详情</div>
        </div>
        <div>
            <div class="contItem">
                <div class="contItem_one">
                    <span>中风险</span>
                </div>
                <div class="contItem_two">
                    <img src="@/assets/images/profile.jpg" alt="">
                    <div class="line"></div>
                    <div>
                        <div class="contItem_two_t">周国华</div>
                        <div class="contItem_two_mid">生活管家：李红</div>
                        <!-- <div class="contItem_two_mid">2024-10-10 星期四 11：10：10在房间摔倒</div> -->
                        <!-- <div class="contItem_two_b">离床</div> -->
                    </div>
                </div>
                <div class="contItem_three">
                    <img src="@/assets/images/address.svg" alt="">
                    房间号：3栋405
                </div>
                <div class="contItem_four">
                    <div class="contItem_four_l">
                        <img src="@/assets/images/caram.svg" alt="">
                        摄像头信息 <span style="margin-left: 8px;" class="el-icon-arrow-down"></span>
                    </div>
                    <!-- <div class="contItem_four_r">呼叫楼管</div> -->
                </div>
            </div>
        </div>
        <userInfot :checkData="checkData" />
        <!-- 添加编辑 -->
        <indexAdd :show="open" :checkData="checkData" :types="types" @close="open = false" @updata="" />
    </div>
</template>

<script>
import indexAdd from './indexAdd'
export default {
    data() {
        return {
            open: false,
            types: ''
        };
    },
    components: {
        indexAdd
    },
    props: {
        show: {
            type: Boolean,
            default: false,
        },
        checkData: {
            type: Object,
            default: {},
        },
    },

    watch: {
        show() {
            this.visible = this.show;

            if (this.show) {

            }
        },
        checkData(newV,oldV) {
           console.log(newV,oldV,'123456789');
        },
    },
    created() {

    },

    methods: {
        onClose() {
            this.$emit("close");
        },
    },
};
</script>
<style lang="scss" scoped>
.containers {
    .contItem {
        width: 348px;
        height: 206px;
        border-radius: 10px;
        border: 1px solid #ccc;
        padding: 12px 16px;
        margin: 10px 0;
        color: rgba(102, 102, 102, 1);

        .line {
            background: rgba(219, 218, 222, 1);
            height: 34px;
            width: 1px;
        }


        .contItem_one {
            text-align: right;

            >span {
                display: inline-block;
                font-size: 12px;
                width: 48px;
                text-align: center;
                line-height: 17px;
                border: 1px solid rgba(255, 236, 238, 1);
                color: rgba(255, 49, 65, 1);
                border-radius: 2px;
            }
        }

        .contItem_two {
            display: flex;
            align-items: center;
            font-size: 12px;
            color: #666;

            img {
                width: 44px;
                height: 44px;
            }

            .line {
                margin: 0 12px;
            }

            .contItem_two_t {
                font-size: 16px;
            }

            .contItem_two_mid {
                margin: 6px 0;
            }

            .contItem_two_b {
                display: inline-block;
                font-size: 12px;
                padding: 0 10px;
                text-align: center;
                line-height: 17px;
                border: 1px solid rgba(255, 236, 238, 1);
                color: rgba(255, 49, 65, 1);
                border-radius: 2px;
            }
        }

        .contItem_three {
            display: flex;
            align-items: center;
            font-size: 12px;
            margin: 12px 0;

            img {
                width: 28px;
                height: 28px;
                margin-right: 8px;
            }
        }

        .contItem_four {
            display: flex;
            align-items: center;
            justify-content: space-between;

            font-size: 12px;

            .contItem_four_l {
                display: flex;
                align-items: center;

                img {
                    width: 28px;
                    height: 28px;
                    margin-right: 8px;
                }
            }

            .contItem_four_r {
                font-size: 12px;
                width: 73px;
                text-align: center;
                line-height: 24px;
                background: rgba(255, 153, 0, 1);
                color: #fff;
                border-radius: 4px;
            }
        }
    }
}
</style>
