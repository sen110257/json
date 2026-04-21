<template>
  <div class="page-container search-page">
    <van-nav-bar fixed>
      <template #left>
        <van-icon name="arrow-left" size="20" @click="goBack" />
      </template>
      <template #title>
        <van-search
          v-model="searchKeyword"
          placeholder="搜索商品"
          :autofocus="true"
          @search="handleSearch"
          @cancel="goBack"
          show-action
          shape="round"
        />
      </template>
    </van-nav-bar>

    <div class="page-content" style="padding-top: 46px;">
      <div v-if="!hasSearched" class="history-section">
        <div class="section-header flex-between">
          <span class="section-title">搜索历史</span>
          <van-icon name="delete" size="18" color="#999" @click="clearHistory" />
        </div>
        <div class="history-tags">
          <van-tag
            v-for="(keyword, index) in searchHistory"
            :key="index"
            plain
            size="medium"
            class="history-tag"
            @click="handleHistoryClick(keyword)"
          >
            {{ keyword }}
          </van-tag>
        </div>
      </div>

      <div v-if="hotKeywords.length > 0" class="hot-section">
        <div class="section-header">
          <span class="section-title">热门搜索</span>
        </div>
        <div class="hot-tags">
          <van-tag
            v-for="(keyword, index) in hotKeywords"
            :key="index"
            type="primary"
            plain
            size="medium"
            class="hot-tag"
            @click="handleHotClick(keyword)"
          >
            {{ keyword }}
          </van-tag>
        </div>
      </div>

      <div v-if="hasSearched && searchResults.length === 0" class="empty-state">
        <van-empty description="未找到相关商品" />
        <van-button type="primary" plain @click="resetSearch">返回搜索</van-button>
      </div>

      <div v-if="searchResults.length > 0" class="product-list">
        <div
          class="product-item"
          v-for="product in searchResults"
          :key="product.id"
          @click="goToDetail(product.id)"
        >
          <img :src="product.image" class="product-image" />
          <div class="product-info">
            <p class="product-name text-ellipsis-2">{{ product.name }}</p>
            <div class="product-price-wrap">
              <span class="product-price">¥{{ product.price }}</span>
              <span class="product-original-price">¥{{ product.originalPrice }}</span>
            </div>
            <div class="product-sales">
              已售{{ product.sales }}件
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showConfirmDialog, showToast } from 'vant'
import { mockProducts } from '@/mock/data'

const router = useRouter()

const searchKeyword = ref('')
const hasSearched = ref(false)
const searchResults = ref([])
const searchHistory = ref([])
const hotKeywords = ref(['iPhone', '华为', 'MacBook', '戴森', '运动鞋', '手机'])

function goBack() {
  router.back()
}

function goToDetail(productId) {
  router.push('/product/' + productId)
}

function loadHistory() {
  const history = localStorage.getItem('searchHistory')
  if (history) {
    searchHistory.value = JSON.parse(history)
  }
}

function saveHistory(keyword) {
  if (!searchHistory.value.includes(keyword)) {
    searchHistory.value.unshift(keyword)
    if (searchHistory.value.length > 10) {
      searchHistory.value.pop()
    }
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory.value))
  }
}

function clearHistory() {
  showConfirmDialog({
    title: '提示',
    message: '确定清空搜索历史吗？'
  }).then(() => {
    searchHistory.value = []
    localStorage.removeItem('searchHistory')
    showToast('已清空')
  }).catch(() => {})
}

function handleSearch() {
  if (!searchKeyword.value.trim()) {
    showToast('请输入搜索关键词')
    return
  }

  const keyword = searchKeyword.value.trim()
  saveHistory(keyword)
  
  searchResults.value = mockProducts.filter(item => 
    item.name.toLowerCase().includes(keyword.toLowerCase())
  )
  hasSearched.value = true
}

function handleHistoryClick(keyword) {
  searchKeyword.value = keyword
  handleSearch()
}

function handleHotClick(keyword) {
  searchKeyword.value = keyword
  handleSearch()
}

function resetSearch() {
  hasSearched.value = false
  searchKeyword.value = ''
  searchResults.value = []
}

onMounted(() => {
  loadHistory()
})
</script>

<style scoped lang="less">
.search-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.section-header {
  padding: 12px 16px;
  display: flex;
  align-items: center;
}

.section-title {
  font-size: 14px;
  font-weight: bold;
  color: #333;
}

.history-section,
.hot-section {
  background-color: #fff;
  margin-bottom: 8px;
}

.history-tags,
.hot-tags {
  padding: 0 16px 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.history-tag,
.hot-tag {
  margin: 0;
}

.empty-state {
  text-align: center;
  padding-top: 100px;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  padding: 8px;
  background-color: #f5f5f5;
}

.product-item {
  width: 50%;
  padding: 8px;
  box-sizing: border-box;
  background-color: #fff;
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  object-fit: cover;
}

.product-info {
  padding: 8px 4px;
}

.product-name {
  font-size: 13px;
  color: #333;
  line-height: 1.4;
  height: 36px;
}

.product-price-wrap {
  margin-top: 6px;
  display: flex;
  align-items: baseline;
}

.product-price {
  font-size: 16px;
  font-weight: bold;
  color: #ff5000;
}

.product-original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
  margin-left: 6px;
}

.product-sales {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}
</style>
