<template>
    <div class="tabActivity">

        <div class="tabActivity_cont">
            <div class="tabActivity_l">
                <div class="tabActivity_tit">
                    <div class="l">健康报告</div>
                    <div>
                        <el-radio-group v-model="radio1" fill="#fff3e1" text-color="rgba(255, 153, 0, 1)">
                            <el-radio-button label="1">按日</el-radio-button>
                            <el-radio-button label="2">按周</el-radio-button>
                            <el-radio-button label="3">按季度</el-radio-button>
                        </el-radio-group>
                    </div>
                </div>
                <div class="topSearchBtn">
                    <el-form ref="queryForm" size="mini" :inline="true" style="text-align: right;margin: 20px 0;">
                        <el-form-item>
                            <el-button type="primary" size="mini"
                                style="background: rgba(255, 153, 0, 1);border-color:  rgba(255, 153, 0, 1);">导出</el-button>
                        </el-form-item>
                    </el-form>
                </div>
            </div>
            <userInfo />
        </div>


    </div>
</template>

<script>
import { costYearAdd, } from '@/api/centralControl/index'

export default {
    data() {
        return {
            radio1: '1'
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


    },
};
</script>
<style lang="scss" scoped>
.tabActivity {
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;


    .tabActivity_cont {
        display: flex;
        flex: 1;

        .tabActivity_l {
            flex: 1;
            border-radius: 5px;
            box-shadow: 0 1px 7px 3px rgba(0, 21, 41, 0.08);
            margin: 5px;

            .tabActivity_tit {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin: 20px 20px 0 20px;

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

}
</style>
