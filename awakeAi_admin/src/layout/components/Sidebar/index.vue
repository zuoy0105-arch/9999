<template>
    <div class="leftCollapse">
        <img src="@/assets/images/logo.svg" style="width: 134px;margin-bottom: 20px;" alt="dark">
        <div class="leftCollapse_cont">
            <div v-for="(route, index) in sidebarRouters" :key="route.path + index"
                :class="!route.hidden && route.alwaysShow ? '' : 'hinds'">
                <div v-if="route.meta" class="title">{{ route.meta.title }}</div>
                <div v-if="route.children" class="item_cont">
                    <div v-for="(ite, ind) in route.children">
                        <div v-if="ite.meta" class="item_cont_it"
                            :class="[(route.path + '/' + ite.path) == activeMenu ? 'item_cont_it_active' : '']"
                            @click="toPath(ite, route)"> <svg-icon :icon-class='ite.meta.icon'/>  {{ ite.meta.title }}</div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import Logo from "./Logo";
import SidebarItem from "./SidebarItem";
import variables from "@/assets/styles/variables.scss";

export default {
    components: { SidebarItem, Logo },
    computed: {
        ...mapState(["settings"]),
        ...mapGetters(["sidebarRouters", "sidebar"]),
        activeMenu() {
            const route = this.$route;
            const { meta, path } = route;
            // if set path, the sidebar will highlight the path you set
            if (meta.activeMenu) {
                return meta.activeMenu;
            }
            console.log(path, '123');
            return path;
        },
        showLogo() {
            return this.$store.state.settings.sidebarLogo;
        },
        variables() {
            return variables;
        },
        isCollapse() {
            return !this.sidebar.opened;
        }
    },
    methods: {
        toPath(val, val2) {
            console.log(val.path, val2);
            this.$router.push({ path: val2.path + "/" + val.path })
        },
    },
    mounted() {
        console.log(this.sidebarRouters);
    },
};
</script>

<style scoped lang="scss" scoped>
.leftCollapse {
    position: fixed;
    left: 0;
    top: 0;
    height: 100%;
    width: 260px;
    padding: 20px 15px;
    display: flex;
    flex-direction: column;
    .hinds{
        display: none !important;
    }
    .leftCollapse_cont {
        flex: 1;
        overflow: auto;

        .title {
            color: rgba(153, 153, 153, 1);
            font-size: 12px;
            padding: 8px 0;
            text-align: left;
        }

        .item_cont {
            .item_cont_it {
                color: rgba(102, 102, 102, 1);
                font-size: 15px;
                line-height: 42px;
                padding: 0 15px;
                border-radius: 8px;
                cursor: pointer;
            }

            .item_cont_it_active {
                color: #fff;
                background-image: linear-gradient(to right, rgba(255, 190, 93, 1), rgba(255, 153, 0, 1));
            }
        }

    }
}
</style>