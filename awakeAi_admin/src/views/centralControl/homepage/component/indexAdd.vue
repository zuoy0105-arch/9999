<template>
    <div>
        <!-- 编辑身份信息 -->
        <el-dialog v-dialog-drag  title="编辑身份信息" :visible.sync="show" width="404px" :close-on-click-modal="false"
             append-to-body @close="onClose">
            <el-form ref="form" :model="form" :rules="rules" size="medium" label-width="78px" class="dioForm"
                v-loading="loading">
                <el-form-item label="姓名" prop="name">
                    <el-input  v-model="form.name" placeholder="姓名" />
                </el-form-item>
                <el-form-item label="性别" prop="name">
                    <el-select v-model="form.value" placeholder="请选择">
                        <el-option v-for="dict in dict.type.sys_user_sex" :key="dict.value" :label="dict.label"
                            :value="dict.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="联系方式" prop="name">
                    <el-input  type="tel" v-model="form.name" placeholder="姓名" />
                </el-form-item>
                <el-form-item label="生日" prop="name">
                    <el-date-picker v-model="form.dateRange" value-format="yyyy-MM-dd" type="date"></el-date-picker>
                </el-form-item>
                <el-form-item label="电子邮箱" prop="name">
                    <el-input  type="email" v-model="form.name" placeholder="电子邮箱" />
                </el-form-item>
                <el-form-item label="家庭地址" prop="name">
                    <el-input  v-model="form.name" placeholder="家庭地址" />
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer" style="text-align: right;">
                <el-button @click="onClose">取 消</el-button>
                <el-button type="warning"  @click="submitAddExternal">完 成</el-button>
            </div>
        </el-dialog>

    </div>
</template>

<script>
import { costYearAdd, costYearEdit, } from '@/api/centralControl/index'

export default {
    data() {
        return {
            loading: false,
            form: {
                year: '',
                unitId: '',
            },
            rules: {
                year: [
                    { required: true, message: "执行时间不能为空", },
                ],
            },
        };
    },
    dicts: ['sys_user_sex'],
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
        types: {
            type: String,
            default: 'add',
        },
    },

    watch: {
        show() {
            this.visible = this.show;

            if (this.show) {

                if (this.types == 'edit') {
                    this.form = JSON.parse(JSON.stringify(this.checkData));
                } else {
                    this.$nextTick(() => {
                        this.form = {
                            year: '',
                            unitId: '',
                        }
                    })
                }
            }
        },
    },
    created() {

    },

    methods: {

        onClose() {
            this.$emit("close");
        },
        //提交
        submitAddExternal() {
            this.$refs["form"].validate((valid) => {
                if (valid) {
                    if (this.types == 'add') {
                        costYearAdd(this.form).then(res => {
                            this.$emit("close");

                            this.$emit("updata");
                            this.$modal.msgSuccess("操作成功");
                        })
                    } else {
                        costYearEdit(this.form).then(res => {
                            this.$emit("close");

                            this.$emit("updata");
                            this.$modal.msgSuccess("操作成功");
                        })
                    }
                }
            });
        },
    },
};
</script>
<style lang="scss" scoped>
.dioForm {
    display: flex;
    flex-wrap: wrap;
    max-height: 60vh;
    overflow: hidden;

    .el-form-item {
        width: 100%;
    }

    .el-select,
    .el-date-editor {
        width: 100%;
    }

    .wholeLine {
        width: 100%;
    }

    .fileItem {
        ::v-deep .el-form-item__content {
            display: flex;
            align-items: center;

            .donwBtnFile {
                margin-left: 10px;
                color: #c51c43;
                cursor: pointer;
            }
        }
    }

}
</style>
