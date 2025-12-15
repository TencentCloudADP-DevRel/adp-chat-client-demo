<script setup lang="ts">
import { computed } from 'vue'

export interface StockData {
  code: string
  name: string
  price: number
  change: number
  changePercent: number
  chartData: number[]
  high?: number
  low?: number
  volume?: string
  amount?: string
}

const props = defineProps<{
  stock: StockData
  active?: boolean
}>()

const emit = defineEmits<{
  click: [stock: StockData]
}>()

// 判断涨跌
const isUp = computed(() => props.stock.change >= 0)

// 生成 SVG 路径
const chartPath = computed(() => {
  const data = props.stock.chartData
  if (!data || data.length < 2) return ''
  
  const width = 60
  const height = 30
  const padding = 2
  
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
  const data = props.stock.chartData
  if (!data || data.length < 2) return ''
  
  const width = 60
  const height = 30
  const padding = 2
  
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
</script>

<template>
  <div 
    class="stock-mini-card" 
    :class="{ active, up: isUp, down: !isUp }"
    @click="emit('click', stock)"
  >
    <div class="card-header">
      <span class="stock-name">{{ stock.name }}</span>
      <span class="stock-code">{{ stock.code }}</span>
    </div>
    
    <div class="price-row">
      <span class="price">{{ stock.price.toFixed(2) }}</span>
    </div>
    
    <div class="card-footer">
      <div class="change-info">
        <span class="change">{{ isUp ? '+' : '' }}{{ stock.change.toFixed(2) }}</span>
        <span class="change-percent">{{ isUp ? '+' : '' }}{{ stock.changePercent.toFixed(2) }}%</span>
      </div>
      <div class="chart-container">
        <svg viewBox="0 0 60 30" preserveAspectRatio="none">
          <defs>
            <linearGradient :id="`gradient-${stock.code}`" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" :stop-color="isUp ? 'rgba(230, 50, 50, 0.4)' : 'rgba(0, 200, 83, 0.4)'" />
              <stop offset="100%" :stop-color="isUp ? 'rgba(230, 50, 50, 0)' : 'rgba(0, 200, 83, 0)'" />
            </linearGradient>
          </defs>
          <path :d="areaPath" :fill="`url(#gradient-${stock.code})`" />
          <path 
            :d="chartPath" 
            fill="none" 
            :stroke="isUp ? '#E63232' : '#00C853'" 
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stock-mini-card {
  border-radius: var(--td-radius-medium);
  padding: 10px 12px;
  cursor: pointer;
  border: 1px solid var(--td-component-stroke);
  transition: all 0.2s ease;
}

.stock-mini-card.up {
  background: linear-gradient(135deg, rgba(230, 50, 50, 0.08) 0%, rgba(230, 50, 50, 0.02) 100%);
}

.stock-mini-card.down {
  background: linear-gradient(135deg, rgba(0, 200, 83, 0.08) 0%, rgba(0, 200, 83, 0.02) 100%);
}

.stock-mini-card:hover {
  border-color: var(--td-brand-color-hover);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stock-mini-card.active {
  border-color: var(--td-brand-color);
  box-shadow: 0 0 0 2px rgba(230, 50, 50, 0.1);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.stock-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--td-text-color-primary);
}

.stock-code {
  font-size: 11px;
  color: var(--td-text-color-placeholder);
}

.price-row {
  margin-bottom: 4px;
}

.price {
  font-size: 18px;
  font-weight: 600;
  font-family: 'DIN Alternate', -apple-system, sans-serif;
}

.stock-mini-card.up .price,
.stock-mini-card.up .change,
.stock-mini-card.up .change-percent {
  color: #E63232;
}

.stock-mini-card.down .price,
.stock-mini-card.down .change,
.stock-mini-card.down .change-percent {
  color: #00C853;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.change-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
}

.chart-container {
  width: 50px;
  height: 28px;
}

.chart-container svg {
  width: 100%;
  height: 100%;
}
</style>
