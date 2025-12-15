<script setup lang="ts">
import { ref } from 'vue'

export interface NewsItem {
  id: string
  time: string
  title: string
  subtitle?: string
  isAlert?: boolean
}

const props = withDefaults(defineProps<{
  news?: NewsItem[]
}>(), {
  news: () => []
})

// 模拟快讯数据
const generateMockNews = () => {
  const list: NewsItem[] = [
    {
      id: '1',
      time: '15:59',
      title: '央行：将继续实施稳健的货币政策，保持流动性合理充裕',
      subtitle: '',
      isAlert: true
    },
    {
      id: '2', 
      time: '15:52',
      title: '上证指数收涨0.85%，创业板指涨1.23%',
      subtitle: ''
    },
    {
      id: '3',
      time: '15:45',
      title: '北向资金今日净买入52.6亿元',
      subtitle: '连续3日净流入，累计超150亿元'
    },
    {
      id: '4',
      time: '15:30',
      title: '国务院：加大对科技创新企业的金融支持力度',
      subtitle: '重点支持半导体、人工智能等领域'
    },
    {
      id: '5',
      time: '15:15',
      title: '工信部：推动人工智能产业高质量发展',
      subtitle: '2025年产业规模将超4000亿元'
    },
    {
      id: '6',
      time: '15:00',
      title: '证监会：持续深化资本市场改革开放',
      subtitle: ''
    },
    {
      id: '7',
      time: '14:45',
      title: '沪深两市成交额突破万亿',
      subtitle: '市场情绪明显回暖'
    },
  ]
  return list
}

const newsList = ref<NewsItem[]>(props.news.length > 0 ? props.news : generateMockNews())
</script>

<template>
  <div class="news-flash">
    <div class="news-header">
      <span class="header-title">快讯</span>
    </div>
    
    <div class="timeline-wrapper">
      <t-timeline>
        <t-timeline-item 
          v-for="(item, index) in newsList" 
          :key="item.id"
          :dot-color="item.isAlert ? 'red' : 'default'"
        >
          <div class="news-item">
            <div class="news-meta">
              <span class="news-time">{{ item.time }}</span>
              <span v-if="item.isAlert" class="news-alert-tag">异动</span>
            </div>
            <span class="news-title">{{ item.title }}</span>
            <span v-if="item.subtitle" class="news-subtitle">{{ item.subtitle }}</span>
          </div>
        </t-timeline-item>
      </t-timeline>
    </div>
  </div>
</template>

<style scoped>
.news-flash {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.news-header {
  display: flex;
  align-items: center;
  padding-bottom: 12px;
  flex-shrink: 0;
}

.header-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--td-text-color-primary);
}

.timeline-wrapper {
  flex: 1;
  overflow-y: auto;
}

.news-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.news-meta {
  display: flex;
  align-items: center;
  gap: 6px;
}

.news-time {
  font-size: 11px;
  color: var(--td-text-color-placeholder);
}

.news-alert-tag {
  font-size: 10px;
  padding: 0 4px;
  background: #FEE2E2;
  color: #E63232;
  border-radius: 2px;
}

.news-title {
  font-size: 13px;
  color: var(--td-text-color-primary);
  line-height: 1.4;
  font-weight: 500;
}

.news-subtitle {
  font-size: 12px;
  color: var(--td-text-color-secondary);
  line-height: 1.4;
}

:deep(.t-timeline) {
  padding-left: 0;
}

:deep(.t-timeline-item) {
  padding-bottom: 16px;
  min-height: auto;
}

:deep(.t-timeline-item__wrapper) {
  width: 8px;
  flex-shrink: 0;
}

:deep(.t-timeline-item__wrapper .t-timeline-item__dot) {
  left: 0;
  transform: none;
}

:deep(.t-timeline-item__wrapper .t-timeline-item__tail) {
  left: 3px;
  transform: none;
}

:deep(.t-timeline-item__content) {
  padding-bottom: 0;
  padding-left: 12px;
}

/* 默认黑点 */
:deep(.t-timeline-item__dot--default) {
  background-color: var(--td-text-color-primary);
  border-color: var(--td-text-color-primary) !important;
}

/* 红点 */
:deep(.t-timeline-item__dot--error) {
  background-color: #E63232;
  border-color: #E63232 !important;
}

/* 滚动条样式 */
.timeline-wrapper::-webkit-scrollbar {
  width: 4px;
}

.timeline-wrapper::-webkit-scrollbar-track {
  background: transparent;
}

.timeline-wrapper::-webkit-scrollbar-thumb {
  background: var(--td-scrollbar-color);
  border-radius: 2px;
}
</style>
