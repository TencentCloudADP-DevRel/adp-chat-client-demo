<script setup lang="ts">
import ApplicationList from '@/components/ApplicationList.vue';
import HistoryList from '@/components/ChatList.vue';
import LogoArea from '@/components/LogoArea.vue';
import PersonalAccount from '@/components/PersonalAccount.vue';
import Settings from '@/components/Settings.vue';
import CustomizedIcon from '@/components/CustomizedIcon.vue';
import { ChartIcon, SearchIcon } from 'tdesign-icons-vue-next';
import { useUiStore } from '@/stores/ui';
import { useRouter, useRoute } from 'vue-router';
import { useChatStore } from '@/stores/chat';
import { useAppsStore } from '@/stores/apps';
import { computed } from 'vue';

const uiStore = useUiStore();
const router = useRouter();
const route = useRoute();
const chatStore = useChatStore();
const appsStore = useAppsStore();

const currentRouteName = computed(() => route.name);

const createConversation = () => {
    console.log('create conversation');
    router.push({ name: 'Home' })
    chatStore.setCurrentConversation({
        Id: "",
        AccountId: "",
        Title: "",
        LastActiveAt: 0,
        CreatedAt: 0,
        ApplicationId: appsStore.currentApplicationId || ''
    });
};

const goToMarket = () => {
    router.push({ name: 'Market' });
};

const goToStock = () => {
    router.push({ name: 'Stock' });
};
</script>

<template>
    <t-drawer drawerClassName="custome-drawer" size="280px" :visible="uiStore.drawerVisible" placement="left" :mode="uiStore.isMobile ? 'overlay' : 'push'"
        :show-overlay="false">
        <div class="drawer-content">
            <div class="new-conversation-wrapper">
                <t-button class="new-conversation-btn" variant="outline" block @click="createConversation">
                    <template #icon><CustomizedIcon name="new_conversation" /></template>
                    新对话
                </t-button>
            </div>
            <div class="nav-menu">
                <div class="nav-item" :class="{ active: currentRouteName === 'Market' }" @click="goToMarket">
                    <ChartIcon class="nav-icon" />
                    <span>盯盘</span>
                </div>
                <div class="nav-item" :class="{ active: currentRouteName === 'Stock' }" @click="goToStock">
                    <SearchIcon class="nav-icon" />
                    <span>选股</span>
                </div>
            </div>
            <t-divider />
            <ApplicationList />
            <t-divider />
            <HistoryList />
        </div>
        <template #header>
            <LogoArea />
        </template>
        <template #footer>
            <div class="drawer-footer">
                <PersonalAccount />
                <Settings />
            </div>
        </template>
    </t-drawer>
</template>

<style scoped>
.drawer-content {
    display: flex;
    flex-direction: column;
}

.new-conversation-wrapper {
    padding: var(--td-comp-margin-m) var(--td-comp-margin-l);
}

.new-conversation-btn {
    background: rgba(245, 34, 45, 0.1) !important;
    border-color: transparent !important;
    border-radius: var(--td-radius-round) !important;
    color: var(--td-text-color-primary) !important;
}

.new-conversation-btn :deep(.t-icon),
.new-conversation-btn :deep(.customeized-icon) {
    color: var(--td-brand-color);
}

.new-conversation-btn:hover {
    background: rgba(245, 34, 45, 0.15) !important;
}

.nav-menu {
    padding: 0;
}

.nav-item {
    display: flex;
    align-items: center;
    gap: var(--td-comp-margin-xs);
    padding: var(--td-comp-paddingTB-s) var(--td-comp-paddingLR-s);
    border-radius: var(--td-radius-medium);
    cursor: pointer;
    color: var(--td-text-color-primary);
    font-size: var(--td-font-size-body-medium);
    transition: background 0.2s ease;
    height: var(--td-comp-size-xl);
    line-height: var(--td-comp-size-xl);
}

.nav-item:hover {
    background: var(--td-bg-color-container-hover);
}

.nav-item.active {
    color: var(--td-brand-color);
}

.nav-item.active .nav-icon {
    color: var(--td-brand-color);
}

.nav-icon {
    font-size: 20px;
    color: var(--td-brand-color);
    margin-right: var(--td-comp-margin-xs);
}

.drawer-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
:deep(.custome-drawer .t-drawer__content-wrapper){
    box-shadow: none;
}
</style>
