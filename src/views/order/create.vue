<template>
  <div class="page-container order-create-page">
    <van-nav-bar
      title="确认订单"
      fixed
      left-arrow
      @click-left="goBack"
    />

    <div class="page-content" style="padding-top: 46px; padding-bottom: 70px;">
      <van-cell-group inset class="address-group">
        <van-cell
          v-if="selectedAddress"
          is-link
          @click="goToAddressList"
        >
          <template #icon>
            <van-icon name="location" size="22" color="#ff5000" />
          </template>
          <template #default>
            <div class="address-info">
              <div class="address-top">
                <span class="address-name">{{ selectedAddress.name }}</span>
                <span class="address-phone">{{ selectedAddress.phone }}</span>
                <van-tag v-if="selectedAddress.isDefault" type="primary" size="mini">默认</van-tag>
              </div>
              <div class="address-detail">
                {{ selectedAddress.province }}{{ selectedAddress.city }}{{ selectedAddress.district }}{{ selectedAddress.detail }}
              </div>
            </div>
          </template>
        </van-cell>
        <van-cell
          v-else
          title="请添加收货地址"
          is-link
          @click="goToAddressList"
        >
          <template #icon>
            <van-icon name="add-o" size="22" color="#999" />
          </template>
        </van-cell>
      </van-cell-group>

      <van-cell-group inset class="goods-group">
        <div
          class="goods-item"
          v-for="item in orderItems"
          :key="item.id"
        >
          <img :src="item.image" class="goods-image" />
          <div class="goods-info">
            <p class="goods-name text-ellipsis-2">{{ item.name }}</p>
            <div class="goods-bottom">
              <span class="goods-price">¥{{ item.price }}</span>
              <span class="goods-count">x{{ item.quantity }}</span>
            </div>
          </div>
        </div>
      </van-cell-group>

      <van-cell-group inset class="info-group">
        <van-cell title="配送方式" value="免运费" />
        <van-cell title="订单备注">
          <template #value>
            <input
              type="text"
              class="remark-input"
              v-model="remark"
              placeholder="选填，请输入订单备注"
            />
          </template>
        </van-cell>
      </van-cell-group>

      <van-cell-group inset class="summary-group">
        <van-cell title="商品金额" :value="'¥' + goodsAmount" />
        <van-cell title="运费" value="¥0.00" />
        <van-cell title="优惠券" value="-¥0.00" />
        <van-cell title="实付金额" :value="'¥' + totalAmount" class="total-cell">
          <template #value>
            <span class="total-amount">¥{{ totalAmount }}</span>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <div class="bottom-bar">
      <div class="bar-left">
        <span class="total-text">实付：</span>
        <span class="total-price">¥{{ totalAmount }}</span>
      </div>
      <div class="submit-btn" @click="handleSubmit">提交订单</div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showLoading, hideLoading } from 'vant'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const userStore = useUserStore()

const selectedAddress = ref(null)
const remark = ref('')

const orderItems = computed(() => cartStore.selectedItems)
const goodsAmount = computed(() => cartStore.totalPrice.toFixed(2))
const totalAmount = computed(() => cartStore.totalPrice.toFixed(2))

function goBack() {
  router.back()
}

function goToAddressList() {
  router.push('/address/list')
}

function handleSubmit() {
  if (!selectedAddress.value) {
    showToast('请选择收货地址')
    return
  }
  if (orderItems.value.length === 0) {
    showToast('请选择商品')
    return
  }

  showLoading({ message: '正在提交...' })

  setTimeout(() => {
    hideLoading()
    
    const order = orderStore.createOrder({
      items: [...orderItems.value],
      totalAmount: Number(totalAmount.value),
      address: selectedAddress.value
    })

    cartStore.clearSelected()
    
    showToast({
      message: '订单创建成功',
      duration: 1000,
      onClose: () => {
        router.replace('/order/detail/' + order.id)
      }
    })
  }, 1000)
}

onMounted(() => {
  selectedAddress.value = userStore.getDefaultAddress()
})
</script>

<style scoped lang="less">
.order-create-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.address-group {
  margin-top: 8px;
}

.address-info {
  flex: 1;
}

.address-top {
  display: flex;
  align-items: center;
}

.address-name {
  font-size: 15px;
  font-weight: bold;
  color: #333;
}

.address-phone {
  font-size: 14px;
  color: #666;
  margin-left: 12px;
}

.address-detail {
  font-size: 13px;
  color: #666;
  margin-top: 6px;
  line-height: 1.4;
}

.goods-group {
  margin-top: 8px;
  padding: 12px;
}

.goods-item {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid #f5f5f5;
}

.goods-item:last-child {
  border-bottom: none;
}

.goods-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
}

.goods-info {
  flex: 1;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.goods-name {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}

.goods-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.goods-price {
  font-size: 15px;
  font-weight: bold;
  color: #ff5000;
}

.goods-count {
  font-size: 14px;
  color: #999;
}

.info-group,
.summary-group {
  margin-top: 8px;
}

.remark-input {
  border: none;
  background: none;
  font-size: 14px;
  color: #333;
  text-align: right;
  outline: none;
  width: 180px;
}

.total-amount {
  font-size: 16px;
  font-weight: bold;
  color: #ff5000;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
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
  align-items: baseline;
}

.total-text {
  font-size: 14px;
  color: #333;
}

.total-price {
  font-size: 20px;
  font-weight: bold;
  color: #ff5000;
}

.submit-btn {
  width: 120px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background-color: #ff5000;
  color: #fff;
  border-radius: 20px;
  font-size: 15px;
}
</style>
