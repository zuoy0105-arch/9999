<template>
   <div class="tabActivity_r">
                <img src="@/assets/images/profile.jpg" alt="">
                <div class="tabActivity_r_name">周丽</div>
                <div class="tabActivity_r_tig">高风险长辈</div>
                <div class="tabActivity_r_item">
                     <img src="@/assets/images/profile.jpg" alt="">
                    <div>
                        <div>75岁</div>
                        <div>年龄</div>
                    </div>
                </div>
                <div class="tabActivity_r_item">
                     <img src="@/assets/images/profile.jpg" alt="">
                    <div>
                        <div>nan</div>
                        <div>性别</div>
                    </div>
                </div>
                <div class="tabActivity_r_item">
                     <img src="@/assets/images/profile.jpg" alt="">
                    <div>
                        <div>汉</div>
                        <div>语言</div>
                    </div>
                </div>
                <div class="tabActivity_r_item">
                     <img src="@/assets/images/profile.jpg" alt="">
                    <div>
                        <div>1025</div>
                        <div>房间号</div>
                    </div>
                </div>
                <div class="tabActivity_r_item">
                     <img src="@/assets/images/profile.jpg" alt="">
                    <div>
                        <div>周三</div>
                        <div>生活管家</div>
                    </div>
                </div>
                <div class="tabActivity_r_item">
                     <img src="@/assets/images/profile.jpg" alt="">
                    <div>
                        <div>15145784512</div>
                        <div>联系方式</div>
                    </div>
                </div>
            </div>
  </template>
  
  <script>

  
  export default {
    data() {
      return {
     
      };
    },

  };
  </script>
  
  <style lang="scss">
.tabActivity_r {
            width: 235px;
            border-radius: 5px;
            box-shadow: 0 1px 7px 3px rgba(0, 21, 41, 0.08);
            margin: 5px;
            margin-left: 0;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: baseline;

            >img {
                width: 71px;
                height: 71px;
                align-self: center;
                margin-top: 12px;
            }

            .tabActivity_r_name {
                font-size: 14px;
                color: rgba(51, 51, 51, 1);
                align-self: center;
                margin: 8px 0;
            }

            .tabActivity_r_tig {
                font-size: 12px;
                padding: 0 10px;
                text-align: center;
                line-height: 17px;
                background: rgba(255, 236, 238, 1);
                border: 1px solid rgba(255, 236, 238, 1);
                color: rgba(255, 49, 65, 1);
                border-radius: 2px;
                align-self: center;
            }
            .tabActivity_r_item{
                display: flex;
                align-items: center;
                color: rgba(102, 102, 102, 1);
                font-size: 14px;
                margin: 6px 0;
                >img{
                    width: 34px;
                    height: 34px;
                    margin-right: 12px;
                }
            }
        }
  </style>
  