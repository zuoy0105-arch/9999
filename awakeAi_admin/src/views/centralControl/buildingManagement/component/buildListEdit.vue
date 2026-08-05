<template>
    <div class="containers">
        <div class="containers_one">
            <div class="containers_one_tit">楼栋管理</div>
            <div class="containers_one_back" @click="onClose">控制板</div>
            <div class="containers_one_info"> <span class="el-icon-arrow-right"></span> 增加楼栋</div>
        </div>
        <div class="indexTab_cont">
            <div class="indexTab_cont_one">
                <div class="indexTab_cont_one_item">
                    <span>楼栋信息:</span>

                </div>
                <div class="indexTab_cont_one_item">
                    <span>楼栋名称:</span>
                    <el-input v-model="form.name" style="width: 190px;" placeholder="楼栋名称" clearable />
                </div>
            </div>
            <div class="indexTab_cont_two">
                <el-button type="warning" size="mini" @click="addlist" style="margin-bottom: 8px;">添加楼层</el-button>
                <el-button type="warning" size="mini" @click="submits" style="margin-bottom: 8px;">保存</el-button>
                <el-timeline>
                    <el-timeline-item v-for="(activity, index) in form.floors" :key="index" placement="top"
                        :timestamp="'楼层' + (index + 1)">
                        <div class="timeline_item" v-for="(ite, ind) in activity.rooms" :key="ind">
                            <div>
                                <span>房间号:</span>
                                <el-input v-model="ite.name" placeholder="房间号" clearable />
                            </div>
                            <div>
                                <span>摄像头:</span>
                                <el-select v-model="ite.classnature" placeholder="请选择摄像头">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value">
                                    </el-option>
                                </el-select>
                            </div>
                        </div>
                        <div>
                            <el-button size="mini" type="warning" @click="addRoom(index)">添加</el-button>
                        </div>
                    </el-timeline-item>
                </el-timeline>

            </div>
        </div>
    </div>
</template>

<script>
import { buildingSave ,buildingUpdate} from '@/api/centralControl/index'
import buildItem from './buildItem'
export default {
    data() {
        return {
            open: false,
            form: {
                name: '',
                floors: [{
                    name: '',
                    rooms: [{
                        name: '',
                        classnature: '',
                    }]
                },],
            },
            options: [],

        };
    },
    components: {
        buildItem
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
                if (this.types == 'add') {
                    this.form = {
                        name: '',
                        floors: [{
                            name: '',
                            rooms: [{
                                name: '',
                                classnature: '',
                            }]
                        },],
                    }
                } else {

                }
            }
        },
    },
    created() {

    },

    methods: {
        //添加楼层
        addlist() {
            this.form.floors.push({
                name: '',
                rooms: [{
                    name: '',
                    classnature: '',
                }]
            })
        },
        //添加房间
        addRoom(index) {
            this.form.floors[index].rooms.push({
                name: '',
                classnature: '',
            })
        },
        submits() {
            if (this.types == 'add') {
                buildingSave(this.form).then(res => {
                    console.log(res);
                })
            } else {
                buildingUpdate(this.form).then(res => {
                    console.log(res);
                })
            }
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

        .indexTab_cont_one {
            margin: 20px;
            padding: 20px;
            box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

            .indexTab_cont_one_item {
                display: flex;
                align-items: center;
                font-size: 14px;

                span {
                    width: 100px;
                }

                &:first-child {
                    margin-bottom: 16px;
                    font-size: 12px;
                }
            }
        }

        .indexTab_cont_two {
            padding: 0 20px;

            .timeline_item {
                background: #f8f8f8;
                border-radius: 6px;
                padding: 14px 11px;
                display: flex;
                margin-bottom: 10px;

                >div {
                    display: flex;
                    align-items: center;

                    >span {
                        width: 100px;
                        text-align: center;
                    }
                }
            }
        }
    }
}
</style>
