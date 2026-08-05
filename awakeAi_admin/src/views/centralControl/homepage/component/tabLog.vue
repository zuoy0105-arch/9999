<template>
    <div class="tabRisk">
        <div class="tabRisk_l">
            <div class="tabRisk_tit">
                <div class="l">活动列表和回放</div>
            </div>
            <div class="topSearchBtn">
                <el-form :model="queryParams" ref="queryForm" size="mini" :inline="true">
                    <el-form-item prop="planname">
                        <el-input v-model="queryParams.planname" placeholder="搜索内容" clearable
                            @keyup.enter.native="handleQuery" />
                    </el-form-item>
                    <el-form-item prop="classnature">
                        <el-select v-model="queryParams.classnature" placeholder="活动等级">
                            <el-option v-for="item in options" :key="item.value" :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="classnature">
                        <el-date-picker v-model="queryParams.value1" type="daterange" value-format="yyyy-MM-dd"
                            range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
                        </el-date-picker>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" size="mini"
                            style="background: rgba(255, 153, 0, 1);border-color:  rgba(255, 153, 0, 1);">导出</el-button>
                    </el-form-item>
                </el-form>


            </div>

            <div style="flex: 1; overflow-y: auto">
                <el-timeline>
                    <el-timeline-item v-for="(activity, index) in activities" :key="index" placement="top"
                        :timestamp="activity.timestamp">
                        <div class="timeline_item">
                            <div class="timeline_item_one">
                                <div class="timeline_item_one_l">
                                    <div>头疼</div>
                                    <div class="">高风险</div>
                                </div>
                                <div class="timeline_item_one_r">已处理</div>
                            </div>
                            <div class="timeline_item_two">
                                <img src="@/assets/images/caram.svg" alt="">
                                <div>系统检测到长辈夜间离床</div>
                            </div>
                        </div>
                    </el-timeline-item>
                </el-timeline>
            </div>



        </div>
        <userInfo />
    </div>
</template>

<script>
import { costYearAdd, } from '@/api/centralControl/index'

export default {
    data() {
        return {
            activities: [{
                content: '20234年03月14日星期三 12:00:00',
                timestamp: '2018-04-15'
            }, {
                content: '20234年03月14日星期三 12:00:00',
                timestamp: '2018-04-13'
            }, {
                content: '20234年03月14日星期三 12:00:00',
                timestamp: '2018-04-11'
            }],
            loading: false,
            queryParams: {},
        };
    },
    dicts: [],
    components: {
    },
    props: {

    },

    watch: {

    },
    mounted() {

    },

    methods: {
        getList() { },

    },
};
</script>
<style lang="scss" scoped>
.tabRisk {
    height: 100%;
    overflow: hidden;
    display: flex;

    .tabRisk_l {
        border-radius: 5px;
        box-shadow: 0 1px 7px 3px rgba(0, 21, 41, 0.08);
        margin: 5px;
        flex: 1;
        padding: 0 20px;
        overflow: hidden;
        display: flex;
        flex-direction: column;

        .tabRisk_tit {
            margin: 20px 20px 20px 0;

            .l {
                display: flex;
                align-items: center;
                font-size: 16px;

                &::before {
                    content: '';
                    width: 3px;
                    height: 16px;
                    background: rgba(254, 126, 7, 1);
                    border-radius: 2px;
                    margin-right: 8px;
                }
            }
        }

        .timeline_item {
            background: #f8f8f8;
            border-radius: 6px;
            padding: 14px 11px;

            .timeline_item_one {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 7px;
                .timeline_item_one_l {
                    font-size: 12px;
                    color: rgba(51, 51, 51, 1);
                    display: flex;
                    align-items: center;

                    >div:last-child {
                        font-size: 12px;
                        margin-left: 8px;
                        padding: 0 10px;
                        text-align: center;
                        line-height: 17px;
                        border: 1px solid rgba(255, 236, 238, 1);
                        color: rgba(255, 49, 65, 1);
                        background: #ffecee;
                        border-radius: 2px;
                    }
                }

                .timeline_item_one_r {}
            }

            .timeline_item_two {
                display: flex;
                align-items: center;

                img {
                    width: 150px;
                    height: 53px;
                    border-radius: 8px;
                    margin-right: 20px;
                }
            }

        }
    }
}
</style>
