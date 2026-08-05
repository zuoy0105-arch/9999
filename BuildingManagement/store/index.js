import Vue from "vue";
import Vuex from "vuex";
Vue.use(Vuex);
const store = new Vuex.Store({
    state: { //存放状态
        "errorText": 1,
    },
    mutations: {
        errorTextFun(state, value) {
            // 变更状态
            uni.setStorageSync('errorName', value)
            console.log(value);
            state.errorText += 1;
        }
    }
});
export default store;