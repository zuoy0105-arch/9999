<template>
    <div class="app-container showdows">
        <div class="containers_one">
            <div class="containers_one_tit">摄像头管理</div>
            <div class="containers_one_back">控制板</div>
            <el-button type="warning" class="containers_one_r" size="mini" @click="open = true">添加摄像头</el-button>
        </div>
        <div class="topSearchBtn">
            
        

            <el-form :model="queryParams" ref="queryForm" size="mini" :inline="true" v-show="showSearch">
                <el-form-item prop="planname">
                    <el-input v-model="queryParams.planname" placeholder="搜索内容" clearable
                        @keyup.enter.native="handleQuery" />
                </el-form-item>
                <el-form-item prop="classnature">
                    <el-select v-model="queryParams.classnature" placeholder="在线状态">
                        <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="warning" icon="el-icon-search" size="mini" @click="handleQuery"></el-button>
                    <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"></el-button>
                </el-form-item>
            </el-form>

            <!-- <el-row :gutter="10" class="mb8" type="flex" justify="end">

                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row> -->

        </div>

        <div style="flex: 1; overflow: hidden">
            <el-table border v-loading="loading" ref="dataList" class="table-style" @row-click="rowClick"
                highlight-current-row height="100%" :data="dataList">
                <el-table-column label="序号" align="center" width="50">
                    <template slot-scope="scope">
                        <span>{{ (queryParams.pageNum - 1) * queryParams.pageSize + scope.$index + 1 }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="摄像头名称" align="center" prop="year" />
                <el-table-column label="摄像头IP" align="center" prop="unitName" />
                <el-table-column label="在线状态" align="center" prop="plannedCost" />
                <el-table-column label="绑定位置" align="center" prop="totalPlannedCost" />

                <el-table-column label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button size="mini" type="text" icon="el-icon-edit"
                            @click="handleUpdate(scope.row)">查看</el-button>
                        <el-button size="mini" type="text" icon="el-icon-edit"
                            @click="handleUpdate(scope.row)">呼叫管家</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <pagination :total="total" :page.sync="queryParams.pageNum"
            :limit.sync="queryParams.pageSize" @pagination="getList" />
            <cameraAdd :show="open" :checkData="checkData" @close="open = false" />
    </div>
</template>

<script>
// import { costYearList, costYearRemove } from '@/api/plan/procurement'
import cameraAdd from './component/cameraAdd'

export default {
    name: "Plan",
    dicts: [],
    components: {
        cameraAdd
    },
    data() {
        return {
            open:false,
            checkData: {},
            // 遮罩层
            loading: true,
            // 显示搜索条件
            showSearch: true,
            // 总条数
            total: 0,
            // 培训计划表格数据
            dataList: [],

            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 20,
                year: undefined,
                trainingmode: undefined,
            },
        };
    },
    watch: {
    },
    created() {

    },
    mounted() {

        this.getList();
    },
    computed: {


    },
    methods: {
        handleUpdate() {

        },

        /** 查询培训计划列表 */
        getList() {
            this.loading = true;
            this.checkData = {};
            costYearList(this.queryParams).then(response => {
                this.dataList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
        },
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
        //表格点击某行
        rowClick(row, column, event) {
            this.checkData = row;
        },
        /** 删除按钮操作 */
        handleDelete() {
            const seqkey = this.checkData.id
            this.$modal.confirm('是否确认删除？').then(() => {
                costYearRemove(seqkey).then(() => {
                    this.getList();
                    this.$modal.msgSuccess("删除成功");
                })
            }).catch(() => { });
        },
        /** 下载模板操作 */
        importTemplate() {
            this.download("/pxbclass/finance/downloadUnitFinanceTemplate", {
            }, `plan_template_${new Date().getTime()}.xlsx`)
        },
        /** 导入 */
        handleImport() {
            this.upload.titleload = "导入";
            this.upload.openload = true;
        },
        // 文件上传中处理
        handleFileUploadProgress(event, file, fileList) {
            this.upload.isUploading = true;
        },
        errorUpload() {
            this.loadUpload = false;
        },
        // 文件上传成功处理
        handleFileSuccess(response, file, fileList) {
            this.$modal.closeLoading();
            this.upload.openload = false;
            this.upload.isUploading = false;
            this.loadUpload = false;
            this.$refs.upload.clearFiles();
            this.getList();

            if (response.url) {
                this.$store.commit("app/setImportResultsMsg", response.msg);
                this.$store.commit("app/setImportResultsUrl", response.url);
                this.$store.commit("app/setImportResultsShow", true);
            } else if (!response.url && response.code == '200') {
                this.$modal.msgSuccess('导入成功!')
            } else {
                this.$modal.msgError(response.msg)
            }

        },
        // 提交上传文件
        submitFileForm() {
            this.loadUpload = true;
            this.$refs.upload.submit();
        },
        /** 导出 */
        handleExport() {
            this.download('/pxbclass/plan/executive/export', {
                ...this.queryParams
            }, `implementation_${new Date().getTime()}.xlsx`)
        },
    }
};
</script>


<style lang="scss" scoped>

</style>
