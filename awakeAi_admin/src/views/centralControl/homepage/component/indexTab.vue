<template>
    <div class="containers">
        <div class="containers_one">
            <div class="containers_one_tit">长辈管理</div>
            <div class="containers_one_back" @click="onClose">控制板</div>
            <div class="containers_one_info"> <span class="el-icon-arrow-right"></span> 周国华的行为报告</div>
        </div>
        <el-tabs v-model="activeName" @tab-click="handleClick">
            <el-tab-pane label="活动报告" name="1"></el-tab-pane>
            <el-tab-pane label="风险活动列表和回放" name="2"></el-tab-pane>
            <el-tab-pane label="风险处理日志" name="3"></el-tab-pane>
            <el-tab-pane label="健康报告" name="4"></el-tab-pane>
        </el-tabs>
        <div class="indexTab_cont">
            <tabActivity v-if="activeName == '1'" />
            <tabRisk v-if="activeName == '2'" />
            <tabLog v-if="activeName == '3'" />
            <tabReport v-if="activeName == '4'" />
        </div>
    </div>
</template>

<script>
import tabActivity from './tabActivity.vue'
import tabRisk from './tabRisk.vue'
import tabLog from './tabLog.vue'
import tabReport from './tabReport.vue'
export default {
    data() {
        return {
            open: false,
            types: '',
            activeName: '1'
        };
    },
    components: {
        tabActivity,
        tabRisk,
        tabLog,
        tabReport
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
        handleClick(){},
        onClose() {
            this.$emit("close");
        },
    },
};
</script>
<style lang="scss" scoped>
.containers {
  .indexTab_cont{
    flex: 1;
    overflow: hidden;
    padding:  0;
        // margin: 20px 0;
        // border-radius: 5px;
        // box-shadow: 0 1px 7px 3px rgba(0, 21, 41, 0.08);
  }
}
</style>
