<script setup lang="ts">
import Logo from '@/assets/img/favicon.ico';
import { useUiStore } from '@/stores/ui';
import CustomizedIcon from '@/components/CustomizedIcon.vue';

const uiStore = useUiStore();

const getLogo = () => {
    return Logo;
};

const toggleSidebar = () => {
    uiStore.toggleDrawer();
};

</script>

<template>
    <div class="header-logo-container">
        <div class="logo-text-wrapper">
            <img :src="getLogo()" alt="Logo" class="header-logo" />
            <span class="header-title">问股</span>
        </div>
        <div class="action-buttons">
            <t-tooltip content="收缩侧边栏">
                <t-button shape="square" variant="text" @click="toggleSidebar">
                    <CustomizedIcon name="sidebar" />
                </t-button>
            </t-tooltip>
        </div>
    </div>
</template>

<style scoped>
.header-logo-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 var(--td-comp-paddingLR-s);
    width: 100%;
}

.logo-text-wrapper {
    display: flex;
    align-items: center;
}

.header-logo {
    height: var(--td-size-9);
}

.header-title {
    font-size: var(--td-font-size-title-large);
    font-weight: 600;
    margin: 0;
    margin-left: var(--td-comp-margin-s);
    color: var(--td-text-color-primary);
}

.action-buttons {
    display: flex;
    align-items: center;
    gap: var(--td-comp-margin-xs);
}
</style>
