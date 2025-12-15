<script setup lang="ts">
// 选股页面 - Stock Picker
// 后续将集成选股功能
</script>

<template>
    <div class="stock-page">
        <div class="stock-header">
            <h2>选股</h2>
        </div>
        <div class="stock-content">
            <div class="placeholder">
                <p>选股功能将在此处实现</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.stock-page {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: var(--td-bg-color-container);
    padding: var(--td-comp-paddingTB-xl) var(--td-comp-paddingLR-xl);
}

.stock-header h2 {
    margin: 0;
    font-size: var(--td-font-size-headline-small);
    color: var(--td-text-color-primary);
}

.stock-content {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: var(--td-comp-margin-xl);
}

.placeholder {
    text-align: center;
    color: var(--td-text-color-secondary);
    padding: var(--td-comp-paddingTB-xxl);
    border: 1px dashed var(--td-component-border);
    border-radius: var(--td-radius-medium);
    width: 100%;
}
</style>
