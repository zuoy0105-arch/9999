<template>
    <div class="containers">
        <div class="containers_one">
            <div class="containers_one_tit">楼栋管理</div>
            <div class="containers_one_back" @click="onClose">控制板</div>
            <div class="containers_one_info"> <span class="el-icon-arrow-right"></span> 楼管信息</div>
        </div>
        <div class="indexTab_cont">
        <userInfot :checkData="checkData" :showTit="false" />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            open: false,
            types: '',
        };
    },
    components: {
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
    .indexTab_cont {
        flex: 1;
        overflow: hidden;
        padding: 0;
        display: flex;
        flex-direction: column;

        // margin: 20px 0;
        // border-radius: 5px;
        // box-shadow: 0 1px 7px 3px rgba(0, 21, 41, 0.08);
        .containers_two {
            padding: 20px;
            margin: 20px 0;
            border-radius: 5px;
            box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
            color: rgba(51, 51, 51, 1);

            .containers_two_item {
                font-size: 14px;
                display: flex;
                align-items: center;
                margin-bottom: 16px;

                >div:first-child {
                    width: 110px;
                }
            }

            .containers_two_btn {
                margin-top: 150px;
                background: rgba(255, 153, 0, 1);
                width: 110px;
                height: 25px;
                line-height: 25px;
                font-size: 12px;
                padding: 0;
            }
        }

        .contItem_empty {
            width: 348px;
            margin: 0 10px;
        }

        .contItem {
            width: 348px;
            height: 206px;
            border-radius: 10px;
            border: 1px solid #ccc;
            padding: 12px 16px;
            margin: 10px;
            color: rgba(102, 102, 102, 1);

            .line {
                background: rgba(219, 218, 222, 1);
                height: 34px;
                width: 1px;
            }

            .contItem_info {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                color: rgba(51, 51, 51, 1);

                :first-child {
                    font-size: 32px;
                    font-weight: 700;
                    margin-bottom: 10px;
                }

                :last-child {
                    font-size: 16px;
                }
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
}
</style>
