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

            <div style="flex: 1; overflow: hidden">
                <el-table border v-loading="loading" ref="dataList" class="table-style" @row-click="rowClick"
                    highlight-current-row height="100%" :data="dataList">
                    <el-table-column type="expand">
                        <template slot-scope="props">
                          <div @click="playVideos(props)">
                            <span class="el-icon-video-play"></span> 视频回放
                          </div>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column label="序号" align="center" width="50">
                        <template slot-scope="scope">
                            <span>{{ (queryParams.pageNum - 1) * queryParams.pageSize + scope.$index + 1 }}</span>
                        </template>
                    </el-table-column> -->
                    <el-table-column label="活动名称" align="center" prop="totalPlannedCost" />
                    <el-table-column label="活动位置" align="center" prop="provinceUnitName" />
                    <el-table-column label="起始时间" align="center" prop="provincePlannedCost" />
                    <el-table-column label="终止时间" align="center" prop="year" />
                    <el-table-column label="活动等级" align="center" prop="threeNewCompanyName" />

                </el-table>
            </div>

            <pagination  :total="total" :page.sync="queryParams.pageNum"
                :limit.sync="queryParams.pageSize" @pagination="getList" />

        </div>
        <userInfo />
    </div>
</template>

<script>
import { costYearAdd, } from '@/api/centralControl/index'

export default {
    data() {
        return {
            dataList: [],
            loading: false,
            total: 0,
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
        playVideos(){
            
        },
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
    }
}
</style>
