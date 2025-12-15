<script setup lang="ts">
import { ref, computed } from 'vue'

export interface StockData {
  code: string
  name: string
  price: number
  change: number
  changePercent: number
  chartData: number[]
  high?: number
  low?: number
  open?: number
  volume?: string
  amount?: string
}

const props = defineProps<{
  stock: StockData
}>()

// 时间范围
const timeRanges = ['分时', '日K', '周K', '月K', '年K']
const activeRange = ref('分时')

// 判断涨跌
const isUp = computed(() => props.stock.change >= 0)

// 生成更详细的图表数据
const detailedChartData = computed(() => {
  const baseData = props.stock.chartData
  if (!baseData || baseData.length < 2) return []
  
  const result: number[] = []
  for (let i = 0; i < baseData.length - 1; i++) {
    const start = baseData[i]
    const end = baseData[i + 1]
    const steps = 5
    for (let j = 0; j < steps; j++) {
      const t = j / steps
      const value = start + (end - start) * t + (Math.random() - 0.5) * 0.5
      result.push(value)
    }
  }
  result.push(baseData[baseData.length - 1])
  return result
})

// 生成 SVG 路径
const chartPath = computed(() => {
  const data = detailedChartData.value
  if (!data || data.length < 2) return ''
  
  const width = 500
  const height = 120
  const padding = 5
  
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - 2 * padding)
    const y = height - padding - ((value - min) / range) * (height - 2 * padding)
    return `${x},${y}`
  })
  
  return `M ${points.join(' L ')}`
})

// 生成填充区域路径
const areaPath = computed(() => {
  const data = detailedChartData.value
  if (!data || data.length < 2) return ''
  
  const width = 500
  const height = 120
  const padding = 5
  
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - 2 * padding)
    const y = height - padding - ((value - min) / range) * (height - 2 * padding)
    return `${x},${y}`
  })
  
  return `M ${padding},${height} L ${points.join(' L ')} L ${width - padding},${height} Z`
})

// 生成时间标签
const timeLabels = ['09:30', '10:30', '11:30', '13:30', '14:30', '15:00']
</script>

<template>
  <div class="stock-chart" :class="{ up: isUp, down: !isUp }">
    <!-- 头部信息 -->
    <div class="chart-header">
      <div class="header-left">
        <div class="stock-title">
          <span class="stock-name">{{ stock.name }}</span>
          <span class="stock-code">{{ stock.code }}</span>
        </div>
        <div class="price-row">
          <span class="current-price">{{ stock.price.toFixed(2) }}</span>
          <span class="change">{{ isUp ? '+' : '' }}{{ stock.change.toFixed(2) }}</span>
          <span class="change-percent">{{ isUp ? '+' : '' }}{{ stock.changePercent.toFixed(2) }}%</span>
        </div>
      </div>
      <div class="header-right">
        <div class="info-row">
          <div class="info-item">
            <span class="label">最高</span>
            <span class="value up-text">{{ stock.high?.toFixed(2) || '--' }}</span>
          </div>
          <div class="info-item">
            <span class="label">最低</span>
            <span class="value down-text">{{ stock.low?.toFixed(2) || '--' }}</span>
          </div>
          <div class="info-item">
            <span class="label">成交量</span>
            <span class="value">{{ stock.volume || '--' }}</span>
          </div>
          <div class="info-item">
            <span class="label">成交额</span>
            <span class="value">{{ stock.amount || '--' }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 时间范围选择 -->
    <div class="time-range-bar">
      <div 
        v-for="range in timeRanges" 
        :key="range"
        class="range-item"
        :class="{ active: activeRange === range }"
        @click="activeRange = range"
      >
        {{ range }}
      </div>
    </div>
    
    <!-- 图表区域 -->
    <div class="chart-area">
      <svg viewBox="0 0 500 120" preserveAspectRatio="none" class="chart-svg">
        <!-- 网格线 -->
        <g class="grid-lines">
          <line v-for="i in 4" :key="i" 
            x1="0" :y1="i * 30" 
            x2="500" :y2="i * 30" 
            stroke="var(--td-component-stroke)" 
            stroke-width="0.5" 
            stroke-dasharray="3,3"
          />
        </g>
        
        <!-- 填充区域 -->
        <defs>
          <linearGradient :id="`chartGradient-${stock.code}`" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" :stop-color="isUp ? 'rgba(230, 50, 50, 0.25)' : 'rgba(0, 200, 83, 0.25)'" />
            <stop offset="100%" :stop-color="isUp ? 'rgba(230, 50, 50, 0)' : 'rgba(0, 200, 83, 0)'" />
          </linearGradient>
        </defs>
        <path :d="areaPath" :fill="`url(#chartGradient-${stock.code})`" />
        
        <!-- 折线 -->
        <path 
          :d="chartPath" 
          fill="none" 
          :stroke="isUp ? '#E63232' : '#00C853'" 
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      
      <!-- 时间标签 -->
      <div class="time-labels">
        <span v-for="label in timeLabels" :key="label" class="time-label">{{ label }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stock-chart {
  background: var(--td-bg-color-container);
  border-radius: var(--td-radius-medium);
  padding: 12px;
  height: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--td-component-stroke);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stock-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stock-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--td-text-color-primary);
}

.stock-code {
  font-size: 11px;
  color: var(--td-text-color-placeholder);
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.current-price {
  font-size: 24px;
  font-weight: 700;
  font-family: 'DIN Alternate', -apple-system, sans-serif;
}

.change, .change-percent {
  font-size: 13px;
  font-weight: 500;
}

.stock-chart.up .current-price,
.stock-chart.up .change,
.stock-chart.up .change-percent {
  color: #E63232;
}

.stock-chart.down .current-price,
.stock-chart.down .change,
.stock-chart.down .change-percent {
  color: #00C853;
}

.header-right {
  flex-shrink: 0;
}

.info-row {
  display: flex;
  gap: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: right;
}

.info-item .label {
  font-size: 11px;
  color: var(--td-text-color-placeholder);
}

.info-item .value {
  font-size: 12px;
  color: var(--td-text-color-primary);
  font-family: 'DIN Alternate', -apple-system, sans-serif;
}

.up-text {
  color: #E63232 !important;
}

.down-text {
  color: #00C853 !important;
}

.time-range-bar {
  display: flex;
  gap: 2px;
  margin-bottom: 8px;
}

.range-item {
  padding: 3px 10px;
  font-size: 12px;
  color: var(--td-text-color-secondary);
  cursor: pointer;
  border-radius: var(--td-radius-default);
  transition: all 0.2s;
}

.range-item:hover {
  background: var(--td-bg-color-container-hover);
}

.range-item.active {
  color: var(--td-brand-color);
  background: var(--td-brand-color-light);
}

.chart-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.chart-svg {
  flex: 1;
  width: 100%;
  min-height: 80px;
}

.time-labels {
  display: flex;
  justify-content: space-between;
  padding-top: 4px;
}

.time-label {
  font-size: 10px;
  color: var(--td-text-color-placeholder);
}
</style>
