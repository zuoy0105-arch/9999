<template>
    <div class="containers">
        <div class="containers_one">
            <div class="containers_one_tit">楼栋管理</div>
            <div class="containers_one_back" @click="onClose">控制板</div>
            <div class="containers_one_info"> <span class="el-icon-arrow-right"></span> 楼栋信息</div>
            <el-button type="warning" class="containers_one_r" size="mini" @click="open = true">添加楼栋</el-button>
        </div>
        <div class="indexTab_cont">
            <div class="topSearchBtn">
                <el-form :model="queryParams" ref="queryForm" size="mini" :inline="true">
                    <el-form-item prop="planname">
                        <el-input v-model="queryParams.planname" placeholder="搜索内容" clearable
                            @keyup.enter.native="handleQuery" />
                    </el-form-item>

                    <el-form-item prop="classnature">
                        <el-select v-model="queryParams.classnature" placeholder="楼层">
                            <el-option v-for="item in options" :key="item.value" :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="warning" icon="el-icon-search" size="mini" @click="handleQuery"></el-button>
                        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"></el-button>
                    </el-form-item>
                </el-form>
            </div>

            <div style="flex: 1; overflow-y: auto;display: flex;flex-wrap: wrap;justify-content: space-between;">
                <div class="contItem" v-for="(item, index) in dataList" :key="index" @click="toDetail(item)">
                    <div class="contItem_one">
                        <span>中风险</span>
                    </div>
                    <div class="contItem_two">
                        <img src="@/assets/images/profile.jpg" alt="">
                        <div class="line"></div>
                        <div>
                            <div class="contItem_two_t">周国华</div>
                            <div class="contItem_two_mid">生活管家：周四</div>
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
                            摄像头情况:正常 
                            <!-- <span style="margin-left: 8px;" class="el-icon-arrow-down"></span> -->
                        </div>
                        <!-- <div class="contItem_four_r">呼叫楼管</div> -->
                    </div>
                </div>
                <div v-for="item in 4" :key="item" class="contItem_empty"></div>
            </div>
        </div>
         <!-- 添加编辑 -->
         <transition name="el-fade-in-linear">
            <buildListEdit v-show="open" class="transition-box containers_fixed" :checkData="checkData" @close="open = false"></buildListEdit>
        </transition>
    </div>
</template>

<script>

import buildListEdit from './buildListEdit'
export default {
    data() {
        return {
            open: false,
            types: '',
            options:[],
            dataList: [{name:'1'}],
             // 查询参数
             queryParams: {
                pageNum: 1,
                pageSize: 20,
                year: undefined,
                trainingmode: undefined,
            },
        };
    },
    components: {
        buildListEdit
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
          /** 搜索按钮操作 */
          handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.resetForm("queryForm");
            this.handleQuery();
        },
        toDetail(){
            // this.open = true
        },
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
