<template>
    <div class="app-container">
        <div class="topList" v-if="list.length > 0">
            <div class="topList_item" :class="(checkData.id == item.id && (show || show2)) ? 'topList_item_active' : ''"
                @click="toDetail(item)" v-for="(item, index) in list" :key="index">
                <div class="topList_item_l"></div>
                <div class="topList_item_c">工作台1</div>
                <div class="topList_item_r el-icon-close"
                    @click.stop="delList(index, (checkData.id == item.id && (show || show2)))"></div>
            </div>
        </div>
        <div class="cont showdows">
            <div class="containers_one">
                <div class="containers_one_tit">长辈管理</div>
                <div class="containers_one_back">控制板</div>
            </div>
            <div class="topSearch">
                <div>awakeAi,关怀备至</div>
                <el-input class="ipts" placeholder="请输入搜索内容" v-model="queryParams.content"
                    @keyup.enter.native="handleQuery">
                </el-input>
            </div>
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="全部" name="1"></el-tab-pane>
                <el-tab-pane label="高风险" name="2"></el-tab-pane>
                <el-tab-pane label="中风险" name="3"></el-tab-pane>
            </el-tabs>
            <div class="contents">
                <div class="contItem" style="display: flex;align-items: center;" @click="toDetail2(item)">
                    <div class="contItem_info">
                        <div>312</div>
                        <div>风险总数</div>
                    </div>
                    <div class="line"></div>
                    <div class="contItem_info">
                        <div style="color: rgba(255, 49, 65, 1);">312</div>
                        <div>高风险总数</div>
                    </div>
                    <div class="line"></div>
                    <div class="contItem_info">
                        <div style="color: rgba(255, 153, 0, 1);">312</div>
                        <div>中风险总数</div>
                    </div>
                </div>
                <div class="contItem" v-for="(item, index) in dataList" :key="index" @click="toDetail(item)">
                    <div class="contItem_one">
                        <span>中风险</span>
                    </div>
                    <div class="contItem_two">
                        <img src="@/assets/images/profile.jpg" alt="">
                        <div class="line"></div>
                        <div>
                            <div class="contItem_two_t">周国华</div>
                            <div class="contItem_two_mid">2024-10-10 星期四 11：10：10在房间摔倒</div>
                            <div class="contItem_two_b">离床</div>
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
                        <div class="contItem_four_r">呼叫楼管</div>
                    </div>
                </div>
                <div v-for="item in 4" :key="item" class="contItem_empty"></div>
            </div>

            <pagination :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
                @pagination="getList" />

            <!-- 详情 -->
            <transition name="el-fade-in-linear">
                <indexInfo v-show="show" class="transition-box containers_fixed" :checkData="checkData"
                    @close="show = false"></indexInfo>
            </transition>
            <!-- 详情2 -->
            <transition name="el-fade-in-linear">
                <indexTab v-show="show2" class="transition-box containers_fixed" :checkData="checkData"
                    @close="show2 = false"></indexTab>
            </transition>
        </div>

        <!-- 导入 -->
        <el-dialog v-dialog-drag :title="upload.titleload" :visible.sync="upload.openload" width="30%" append-to-body>
            <el-upload :before-upload="$beforeAvatarUpload" ref="upload" :limit="1" accept=".xlsx, .xls"
                :headers="upload.headers" :action="upload.url + '?updateSupport=' + upload.updateSupport"
                :disabled="upload.isUploading" :on-progress="handleFileUploadProgress" :on-success="handleFileSuccess"
                :on-error="errorUpload" :auto-upload="false" drag>
                <i class="el-icon-upload"></i>
                <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
                <div class="el-upload__tip text-center" slot="tip">
                    <div class="el-upload__tip" slot="tip">
                        <el-checkbox v-model="upload.updateSupport" /> 是否更新已经存在的用户数据
                    </div>
                    <span>仅允许导入xls、xlsx格式文件。</span>
                    <el-link type="primary" :underline="false" style="font-size:12px;vertical-align: baseline;"
                        @click="importTemplate">下载模板</el-link>
                </div>
            </el-upload>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitFileForm" :loading="loadUpload">确 定</el-button>
                <el-button @click="upload.openload = false">取 消</el-button>
            </div>
        </el-dialog>

        <!-- 添加编辑 -->
        <indexAdd :show="openplan" :checkData="checkData" :types="types" @close="openplan = false" @updata="getList" />

    </div>
</template>

<script>
import { costYearList, costYearRemove, } from '@/api/centralControl/index'
import { getToken } from '@/utils/auth'
import indexAdd from './component/indexAdd'
import indexInfo from './component/indexInfo'

import indexTab from './component/indexTab'

export default {
    name: "Plan",
    dicts: [],
    components: {
        indexAdd,
        indexInfo,
        indexTab
    },
    data() {
        return {
            list: [],
            activeName: '1',
            checkData: {},
            loadUpload: false,
            // 遮罩层
            loading: true,
            // 显示搜索条件
            showSearch: true,
            // 总条数
            total: 0,
            // 培训计划表格数据
            dataList: [{ id: '1' }, { id: '2' }, { id: '3' }],

            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 20,
                content: '',
            },

            upload: {
                // 是否显示弹出层
                openload: false,
                // 弹出层标题
                titleload: "",
                // 是否禁用上传
                isUploading: false,
                // 是否更新已经存在的用户数据
                updateSupport: 0,
                // 设置上传的请求头部
                headers: { Authorization: "Bearer " + getToken() },
                // 上传的地址
                url: process.env.VUE_APP_BASE_API + "/pxbclass/finance/importUnitFinance",
            },
            types: "add",
            openplan: false,
            show: false,
            show2: false,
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
        handleClick() { },
        toDetail2(val) {
            this.checkData = { id: '1' };
            this.show2 = true;
        },
        delList(index, val) {
            this.list.splice(index, 1);
            if (val) {
                this.show = false;
                this.show2 = false;

            }
        },
        toDetail(val) {
            this.checkData = val;
            let falg = false
            this.list.map((item) => {
                if (item.id == val.id) {
                    falg = true
                }
            })
            if (!falg) {
                this.list.push(val)
            }
            this.show = true;
        },
        handleAdd() {
            this.types = 'add'
            this.openplan = true
        },
        handleUpdate() {
            this.types = 'edit'
            this.openplan = true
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
            this.queryParams.maindeptname = null
            this.queryParams.undertakecompanyname = null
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
.app-container {
    padding: 0;

    .cont {
        flex: 1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        padding: 20px;
        position: relative;

        .topSearch {
            background: rgba(255, 246, 231, 1);
            height: 104px;
            color: rgba(255, 153, 0, 1);
            font-size: 16px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            .ipts {
                margin-top: 10px;
                width: 436px;
                height: 32px;
            }
        }

        .contents {
            flex: 1;
            overflow: hidden;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;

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
}
</style>