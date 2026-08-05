import Vue from 'vue'
import App from './App'

// 此处为引用自定义顶部
import cuCustom from './colorui/components/cu-custom.vue'
Vue.component('cu-custom', cuCustom);
import TnCustom from './components/TnCustom/TnCustom.vue'
Vue.component('tn-custom', TnCustom)

// 引入:uView-UI
import uView from 'uview-ui';
Vue.use(uView);

import api from './utils/request/index'
Vue.prototype.api = api;

import api2 from './utils/request/index2'
Vue.prototype.api2 = api2;

//换算千米和米
Vue.prototype.$conversion = (val) => {
    if (val) {
        return (val / 1000).toFixed(2) + 'km'
    } else {
        return 0;
    }
}
import config from '@/config.js'
Vue.prototype.$updataUrl = config.api.baseURL + '/common/upload';

import store from './store'
Vue.prototype.$store = store;

Vue.config.productionTip = false

App.mpType = 'app'

const app = new Vue({
    ...App
})
app.$mount()