<template>
 <div class="containers_two">
            <div class="containers_two_tit" v-if="showTit">身份卡信息</div>
            <div class="containers_two_item">
                <div>姓名</div>
                <div>周国华</div>
            </div>
            <div class="containers_two_item">
                <div>性别</div>
                <div>男</div>
            </div>
            <div class="containers_two_item">
                <div>联系方式</div>
                <div>1638662279721</div>
            </div>
            <div class="containers_two_item">
                <div>生日</div>
                <div>1987-12-21</div>
            </div>
            <div class="containers_two_item">
                <div>电子邮件</div>
                <div>male@gmail.com</div>
            </div>
            <div class="containers_two_item">
                <div>家庭地址</div>
                <div>深圳市宝安区新乡街道新乡小区A栋1801</div>
            </div>

            <el-button type="warning" class="containers_two_btn" @click="open = true">编辑</el-button>
             <!-- 添加编辑 -->
        <indexAdd :show="open" :checkData="checkData" @close="open = false" />
        </div>
  </template>
  
  <script>
import indexAdd from '@/views/centralControl/homepage/component/indexAdd'
  
  export default {
    data() {
      return {
        open:false,
      };
    },
    components: {
        indexAdd
    },
    props: {
        showTit:{
            type: Boolean,
            default: true,
        },
        show: {
            type: Boolean,
            default: false,
        },
        checkData: {
            type: Object,
            default: {},
        },
    },

  };
  </script>
  
  <style lang="scss">
  .containers_two {
        padding: 20px;
        margin: 20px 0;
        border-radius: 5px;
        box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
        color: rgba(51, 51, 51, 1);

        .containers_two_tit {
            font-size: 16px;
            display: flex;
            align-items: center;
            margin-bottom: 24px;

            &::before {
                content: '';
                width: 3px;
                height: 16px;
                background: rgba(254, 126, 7, 1);
                border-radius: 2px;
                margin-right: 8px;
            }
        }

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
  </style>
  