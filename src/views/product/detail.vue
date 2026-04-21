<template>
  <div class="page-container product-detail-page">
    <van-nav-bar
      title="商品详情"
      fixed
      left-arrow
      @click-left="goBack"
    />

    <div class="page-content" style="padding-top: 46px; padding-bottom: 60px;">
      <van-swipe class="product-swipe" :autoplay="3000" indicator-color="white">
        <van-swipe-item v-for="(image, index) in productImages" :key="index">
          <img :src="image" class="product-image" />
        </van-swipe-item>
      </van-swipe>

      <van-cell-group inset class="price-group">
        <div class="price-wrap">
          <span class="current-price">¥{{ product?.price }}</span>
          <span class="original-price">¥{{ product?.originalPrice }}</span>
        </div>
        <div class="product-name">{{ product?.name }}</div>
        <div class="product-sales">
          已售{{ product?.sales }}件 · 库存{{ product?.stock }}件
        </div>
      </van-cell-group>

      <van-cell-group inset class="spec-group">
        <van-cell
          title="规格"
          :value="selectedSpecText"
          is-link
          @click="showSpecPopup = true"
        />
      </van-cell-group>

      <van-cell-group inset class="action-group">
        <van-cell title="服务" value="正品保证 · 7天无理由 · 极速退款" />
      </van-cell-group>

      <van-cell-group inset class="description-group">
        <van-cell title="商品详情" is-link />
        <div class="description-content">
          <p>{{ product?.description }}</p>
          <div class="spec-list" v-if="product?.specs">
            <div class="spec-item" v-for="spec in product.specs" :key="spec.name">
              <span class="spec-name">{{ spec.name }}:</span>
              <span class="spec-values">{{ spec.values.join(' / ') }}</span>
            </div>
          </div>
        </div>
      </van-cell-group>
    </div>

    <div class="bottom-bar">
      <div class="bar-item" @click="goTo('/cart')">
        <van-icon name="shopping-cart-o" size="20" />
        <span>购物车</span>
        <van-badge :content="cartTotalCount" :show="cartTotalCount > 0" />
      </div>
      <div class="bar-item" @click="goTo('/user')">
        <van-icon name="user-o" size="20" />
        <span>我的</span>
      </div>
      <div class="bar-btn add-cart" @click="handleAddCart">加入购物车</div>
      <div class="bar-btn buy-now" @click="handleBuyNow">立即购买</div>
    </div>

    <van-popup
      v-model:show="showSpecPopup"
      round
      position="bottom"
      :style="{ height: '60%' }"
    >
      <div class="spec-popup">
        <div class="spec-header">
          <img :src="product?.image" class="spec-thumb" />
          <div class="spec-header-info">
            <div class="spec-price">¥{{ product?.price }}</div>
            <div class="spec-stock">库存{{ product?.stock }}件</div>
          </div>
          <van-icon name="cross" size="22" @click="showSpecPopup = false" />
        </div>

        <div class="spec-content">
          <div class="spec-section" v-for="spec in product?.specs" :key="spec.name">
            <div class="spec-title">{{ spec.name }}</div>
            <div class="spec-options">
              <span
                class="spec-option"
                :class="{ active: selectedSpecs[spec.name] === value }"
                v-for="value in spec.values"
                :key="value"
                @click="selectSpec(spec.name, value)"
              >
                {{ value }}
              </span>
            </div>
          </div>

          <div class="quantity-section">
            <div class="spec-title">购买数量</div>
            <van-stepper v-model="buyQuantity" :min="1" :max="product?.stock || 100" />
          </div>
        </div>

        <div class="spec-footer">
          <div class="confirm-btn" @click="confirmSpec">确定</div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useCartStore } from '@/stores/cart'
import { mockProducts } from '@/mock/data'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref(null)
const showSpecPopup = ref(false)
const selectedSpecs = ref({})
const buyQuantity = ref(1)

const productImages = computed(() => {
  return product.value?.images || [product.value?.image]
})

const cartTotalCount = computed(() => {
  return cartStore.totalCount
})

const selectedSpecText = computed(() => {
  if (Object.keys(selectedSpecs.value).length === 0) {
    return '请选择规格'
  }
  return Object.values(selectedSpecs.value).join(' ')
})

function loadProduct() {
  const id = Number(route.params.id)
  product.value = mockProducts.find(item => item.id === id) || null
  
  if (product.value?.specs) {
    product.value.specs.forEach(spec => {
      if (spec.values.length > 0) {
        selectedSpecs.value[spec.name] = spec.values[0]
      }
    })
  }
}

function goBack() {
  router.back()
}

function goTo(path) {
  router.push(path)
}

function selectSpec(name, value) {
  selectedSpecs.value[name] = value
}

function handleAddCart() {
  showSpecPopup.value = true
}

function handleBuyNow() {
  showSpecPopup.value = true
}

function confirmSpec() {
  if (!product.value) return
  
  cartStore.addItem(product.value, buyQuantity.value)
  showToast('已加入购物车')
  showSpecPopup.value = false
}

onMounted(() => {
  loadProduct()
})
</script>

<style scoped lang="less">
.product-detail-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.product-swipe {
  height: 300px;
  background-color: #fff;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.price-group {
  margin-top: 8px;
  padding: 12px;
}

.price-wrap {
  display: flex;
  align-items: baseline;
}

.current-price {
  font-size: 24px;
  font-weight: bold;
  color: #ff5000;
}

.original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
  margin-left: 8px;
}

.product-name {
  font-size: 16px;
  color: #333;
  margin-top: 8px;
  line-height: 1.5;
}

.product-sales {
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.spec-group,
.action-group,
.description-group {
  margin-top: 8px;
}

.description-content {
  padding: 12px;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.spec-list {
  margin-top: 12px;
}

.spec-item {
  padding: 4px 0;
}

.spec-name {
  color: #999;
  margin-right: 8px;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 12px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 12px;
  position: relative;
}

.bar-item span {
  font-size: 10px;
  color: #666;
  margin-top: 2px;
}

.bar-btn {
  flex: 1;
  height: 36px;
  line-height: 36px;
  text-align: center;
  border-radius: 18px;
  font-size: 14px;
  margin-left: 8px;
}

.add-cart {
  background-color: #ff9800;
  color: #fff;
}

.buy-now {
  background-color: #ff5000;
  color: #fff;
}

.spec-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.spec-header {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #eee;
}

.spec-thumb {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.spec-header-info {
  flex: 1;
  margin-left: 12px;
}

.spec-price {
  font-size: 18px;
  font-weight: bold;
  color: #ff5000;
}

.spec-stock {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.spec-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.spec-section {
  margin-bottom: 16px;
}

.spec-title {
  font-size: 14px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}

.spec-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.spec-option {
  padding: 6px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;
  color: #666;
}

.spec-option.active {
  border-color: #ff5000;
  color: #ff5000;
  background-color: #fff5f0;
}

.quantity-section {
  margin-top: 20px;
}

.spec-footer {
  padding: 12px 16px;
  border-top: 1px solid #eee;
}

.confirm-btn {
  height: 44px;
  line-height: 44px;
  text-align: center;
  background-color: #ff5000;
  color: #fff;
  border-radius: 22px;
  font-size: 16px;
}
</style>
