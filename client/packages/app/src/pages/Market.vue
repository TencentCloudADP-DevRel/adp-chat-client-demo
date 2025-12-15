<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUiStore } from '@/stores/ui'
import { useAppsStore, fetchApplicationInfo, MARKET_APP, MARKET_APP_ID } from '@/stores/apps'
import { useChatStore, fetchChatList } from '@/stores/chat'
import { fetchUserInfo } from '@/service/user'
import SideLayout from '@/layout/SideLayout.vue'
import SidebarToggle from '@/components/SidebarToggle.vue'
import AIWarning from '@/components/AIWarning.vue'
import Chat from '@/components/Chat/Index.vue'
import StockMiniCard from '@/components/Market/StockMiniCard.vue'
import StockChart from '@/components/Market/StockChart.vue'
import NewsFlash from '@/components/Market/NewsFlash.vue'
import { ChartIcon } from 'tdesign-icons-vue-next'
import type { StockData } from '@/components/Market/StockMiniCard.vue'

const uiStore = useUiStore()
const appsStore = useAppsStore()
const chatStore = useChatStore()
const route = useRoute()

// 标签页
const activeTab = ref('market')
const tabs = [
  { value: 'market', label: '大盘' },
  { value: 'holding', label: '持股' },
  { value: 'watchlist', label: '自选' },
  { value: 'alert', label: '触发' }
]

// 生成模拟走势数据
const generateChartData = (base: number, trend: number = 0) => {
  const data: number[] = []
  let current = base
  for (let i = 0; i < 30; i++) {
    current += (Math.random() - 0.5 + trend * 0.1) * (base * 0.002)
    data.push(current)
  }
  return data
}

// 股票数据
const stockList = ref<StockData[]>([
  {
    code: '000001',
    name: '上证指数',
    price: 3356.78,
    change: 28.45,
    changePercent: 0.85,
    chartData: generateChartData(3356, 1),
    high: 3368.92,
    low: 3328.15,
    volume: '3.2亿手',
    amount: '4256亿'
  },
  {
    code: '399001',
    name: '深证成指',
    price: 10892.34,
    change: 95.67,
    changePercent: 0.89,
    chartData: generateChartData(10892, 1),
    high: 10925.18,
    low: 10796.52,
    volume: '4.1亿手',
    amount: '5832亿'
  },
  {
    code: '000688',
    name: '科创50',
    price: 986.52,
    change: -8.23,
    changePercent: -0.83,
    chartData: generateChartData(986, -1),
    high: 998.76,
    low: 982.15,
    volume: '0.8亿手',
    amount: '892亿'
  },
  {
    code: '399006',
    name: '创业板指',
    price: 2156.89,
    change: 26.45,
    changePercent: 1.24,
    chartData: generateChartData(2156, 1.5),
    high: 2168.32,
    low: 2130.56,
    volume: '2.5亿手',
    amount: '3125亿'
  }
])

// 当前选中的股票
const currentStockIndex = ref(0)
const currentStock = computed(() => stockList.value[currentStockIndex.value])

const handleCardClick = (stock: StockData) => {
  const index = stockList.value.findIndex(s => s.code === stock.code)
  if (index !== -1) {
    currentStockIndex.value = index
  }
}

onMounted(async () => {
  fetchUserInfo()
  await fetchApplicationInfo()
  
  // 设置盯盘应用为当前应用
  appsStore.setCurrentApplication(MARKET_APP)
  
  // 如果 URL 中有 conversationId，加载对应会话
  const conversationId = route.query.conversationId?.toString()
  await fetchChatList(conversationId)
  
  // 如果没有指定会话，创建新对话
  if (!conversationId) {
    chatStore.setCurrentConversation({
      Id: "",
      AccountId: "",
      Title: "",
      LastActiveAt: 0,
      CreatedAt: 0,
      ApplicationId: MARKET_APP_ID
    })
  }
})
</script>

<template>
  <t-layout class="page-container" :class="uiStore.isMobile ? 'isMobile' : 'pc'">
    <t-content class="content">
      <!-- 复用原有侧边栏 -->
      <SideLayout />
      
      <!-- 主内容区 -->
      <t-layout class="main-layout">
        <t-header class="layout-header">
          <div class="header-app-container">
            <SidebarToggle v-if="!uiStore.drawerVisible" />
            <div class="header-icon-wrapper">
              <ChartIcon class="header-icon" />
            </div>
            <span class="header-app__title">盯盘</span>
          </div>
        </t-header>
        
        <t-content class="layout-content">
          <div class="market-container">
            <!-- 股票卡片区域 -->
            <div class="stock-section">
              <!-- 标签页 -->
              <div class="tab-bar">
                <div 
                  v-for="tab in tabs" 
                  :key="tab.value"
                  class="tab-item"
                  :class="{ active: activeTab === tab.value }"
                  @click="activeTab = tab.value"
                >
                  {{ tab.label }}
                </div>
              </div>
              
              <!-- 股票卡片网格 -->
              <div class="stock-grid">
                <!-- 左侧小卡片（竖向4个） -->
                <div class="mini-cards">
                  <StockMiniCard 
                    v-for="(stock, index) in stockList" 
                    :key="stock.code"
                    :stock="stock"
                    :active="currentStockIndex === index"
                    @click="handleCardClick"
                  />
                </div>
                
                <!-- 右侧详细图表 -->
                <div class="main-chart">
                  <StockChart :stock="currentStock" />
                </div>
              </div>
            </div>
            
            <!-- 快讯区域（横向条） -->
            <div class="news-bar">
              <NewsFlash />
            </div>
            
            <!-- 聊天区域 -->
            <div class="chat-section">
              <Chat routeName="Market" />
            </div>
          </div>
        </t-content>
        
        <t-footer class="layout-footer">
          <AIWarning />
        </t-footer>
      </t-layout>
    </t-content>
  </t-layout>
</template>

<style scoped>
.content {
  height: 100vh;
}

:deep(.custome-drawer .t-drawer__content-wrapper) {
  box-shadow: none;
}

.main-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--td-bg-color-container);
}

.layout-header {
  flex-shrink: 0;
  display: flex;
  padding: var(--td-pop-padding-xl) var(--td-comp-paddingLR-xl);
}

.layout-header .header-app__title {
  color: var(--td-text-color-primary);
  font-size: var(--td-font-size-link-large);
  font-weight: 500;
  margin-left: var(--td-comp-margin-s);
}

.layout-content {
  flex: 1;
  overflow: hidden;
}

.layout-footer {
  flex-shrink: 0;
  padding: var(--td-pop-padding-l);
}

.header-app-container {
  display: flex;
  align-items: center;
}

.header-icon-wrapper {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--td-brand-color-light);
  border-radius: var(--td-radius-medium);
}

.header-icon {
  font-size: 24px;
  color: var(--td-brand-color);
}

/* 盯盘页面布局 */
.market-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px 12px 0;
  max-width: 900px;
  margin: 0 auto;
  width: 100%;
}

.stock-section {
  flex-shrink: 0;
}

.tab-bar {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.tab-item {
  padding: 6px 16px;
  border-radius: var(--td-radius-default);
  cursor: pointer;
  font-size: 13px;
  color: var(--td-text-color-primary);
  background: var(--td-bg-color-container-hover);
  transition: all 0.2s;
}

.tab-item:hover {
  background: var(--td-bg-color-container-active);
}

.tab-item.active {
  background: var(--td-brand-color);
  color: #fff;
}

.stock-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  grid-template-rows: auto;
  gap: 12px;
  margin-bottom: 12px;
}

.mini-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.main-chart {
  min-height: 240px;
  border-radius: var(--td-radius-medium);
  overflow: hidden;
}

/* 快讯区域（垂直列表） */
.news-bar {
  flex-shrink: 0;
  height: 200px;
  margin-bottom: 12px;
}

/* 聊天区域 */
.chat-section {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

/* 隐藏欢迎语区域 */
.chat-section :deep(.greeting-panel) {
  display: none;
}

:deep(.t-chat__footer) {
  position: relative;
}

:deep(.content .t-chat__content, .content .t-chat__detail-reasoning) {
  padding-top: 0;
}

:deep(.content .t-chat__inner) {
  margin-bottom: 0;
}

/* 移动端适配 */
@media (max-width: 1024px) {
  .stock-grid {
    grid-template-columns: 140px 1fr;
  }
}

@media (max-width: 768px) {
  .stock-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
  }
  
  .mini-cards {
    flex-direction: row;
    gap: 8px;
  }
  
  .main-chart {
    min-height: 200px;
  }
  
  .news-bar {
    height: 100px;
  }
}
</style>
