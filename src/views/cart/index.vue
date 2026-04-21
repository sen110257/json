<template>
  <div class="page-container cart-page">
    <van-nav-bar title="购物车" fixed>
      <template #right>
        <span class="edit-text" @click="toggleEdit">{{ isEdit ? '完成' : '编辑' }}</span>
      </template>
    </van-nav-bar>

    <div class="page-content" style="padding-top: 46px; padding-bottom: 120px;">
      <div v-if="cartItems.length > 0">
        <van-swipe-cell
          v-for="item in cartItems"
          :key="item.id"
        >
          <div class="cart-item">
            <van-checkbox
              v-model="item.selected"
              @click="toggleSelect(item.id)"
            />
            <img :src="item.image" class="item-image" @click="goToDetail(item.id)" />
            <div class="item-info">
              <p class="item-name text-ellipsis" @click="goToDetail(item.id)">{{ item.name }}</p>
              <div class="item-bottom">
                <span class="item-price">¥{{ item.price }}</span>
                <van-stepper
                  v-model="item.quantity"
                  :min="1"
                  :max="99"
                  @change="updateQuantity(item.id, item.quantity)"
                />
              </div>
            </div>
          </div>
          <template #right>
            <van-button square text="删除" type="danger" @click="deleteItem(item.id)" />
          </template>
        </van-swipe-cell>
      </div>
      <div v-else class="empty-state">
        <van-empty description="购物车是空的" />
        <van-button type="primary" @click="goToHome">去逛逛</van-button>
      </div>
    </div>

    <div class="bottom-bar" v-if="cartItems.length > 0">
      <div class="bar-left">
        <van-checkbox :checked="isAllSelected" @click="toggleSelectAll">
          全选
        </van-checkbox>
      </div>
      <div class="bar-right">
        <div class="total-info">
          <span class="total-text">合计：</span>
          <span class="total-price">¥{{ totalPrice }}</span>
        </div>
        <div class="submit-btn" @click="handleSettle">
          {{ isEdit ? '删除' : '结算(' + selectedCount + ')' }}
        </div>
      </div>
    </div>

    <Tabbar />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { showConfirmDialog, showToast } from 'vant'
import Tabbar from '@/components/Tabbar.vue'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const isEdit = ref(false)

const cartItems = computed(() => cartStore.cartItems)
const totalPrice = computed(() => cartStore.totalPrice.toFixed(2))
const selectedCount = computed(() => cartStore.selectedCount)
const isAllSelected = computed(() => cartStore.isAllSelected)

function toggleEdit() {
  isEdit.value = !isEdit.value
}

function toggleSelect(id) {
  cartStore.toggleSelect(id)
}

function toggleSelectAll() {
  cartStore.toggleSelectAll()
}

function updateQuantity(id, quantity) {
  cartStore.updateQuantity(id, quantity)
}

function deleteItem(id) {
  showConfirmDialog({
    title: '提示',
    message: '确定删除该商品吗？'
  }).then(() => {
    cartStore.removeItem(id)
    showToast('删除成功')
  }).catch(() => {})
}

function handleSettle() {
  if (isEdit.value) {
    if (selectedCount.value === 0) {
      showToast('请选择要删除的商品')
      return
    }
    showConfirmDialog({
      title: '提示',
      message: `确定删除选中的${selectedCount.value}件商品吗？`
    }).then(() => {
      cartStore.selectedItems.forEach(item => {
        cartStore.removeItem(item.id)
      })
      showToast('删除成功')
    }).catch(() => {})
  } else {
    if (selectedCount.value === 0) {
      showToast('请选择要结算的商品')
      return
    }
    router.push('/order/create')
  }
}

function goToDetail(id) {
  router.push('/product/' + id)
}

function goToHome() {
  router.push('/home')
}
</script>

<style scoped lang="less">
.cart-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.edit-text {
  font-size: 14px;
  color: #333;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background-color: #fff;
  margin-bottom: 8px;
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  margin-left: 12px;
}

.item-info {
  flex: 1;
  margin-left: 12px;
}

.item-name {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.item-price {
  font-size: 16px;
  font-weight: bold;
  color: #ff5000;
}

.empty-state {
  text-align: center;
  padding-top: 100px;
}

.bottom-bar {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  height: 50px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.bar-left {
  display: flex;
  align-items: center;
}

.bar-right {
  display: flex;
  align-items: center;
}

.total-info {
  margin-right: 16px;
}

.total-text {
  font-size: 14px;
  color: #333;
}

.total-price {
  font-size: 18px;
  font-weight: bold;
  color: #ff5000;
}

.submit-btn {
  width: 100px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  background-color: #ff5000;
  color: #fff;
  border-radius: 18px;
  font-size: 14px;
}
</style>
