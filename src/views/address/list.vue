<template>
  <div class="page-container address-list-page">
    <van-nav-bar
      title="收货地址"
      fixed
      left-arrow
      @click-left="goBack"
    >
      <template #right>
        <van-icon name="plus" size="20" @click="goToEdit" />
      </template>
    </van-nav-bar>

    <div class="page-content" style="padding-top: 46px; padding-bottom: 70px;">
      <div v-if="addresses.length > 0">
        <van-swipe-cell
          v-for="item in addresses"
          :key="item.id"
        >
          <div class="address-item" @click="selectAddress(item)">
            <div class="address-info">
              <div class="address-top">
                <span class="address-name">{{ item.name }}</span>
                <span class="address-phone">{{ item.phone }}</span>
                <van-tag v-if="item.isDefault" type="primary" size="mini">默认</van-tag>
              </div>
              <div class="address-detail">
                {{ item.province }}{{ item.city }}{{ item.district }}{{ item.detail }}
              </div>
            </div>
            <div class="address-actions">
              <van-radio :checked="item.isDefault" @click="setDefault(item.id)" />
              <van-icon name="edit" size="18" color="#999" @click.stop="goToEdit(item.id)" />
            </div>
          </div>
          <template #right>
            <van-button square text="删除" type="danger" @click="deleteAddress(item.id)" />
          </template>
        </van-swipe-cell>
      </div>
      <div class="empty-state" v-else>
        <van-empty description="暂无收货地址" />
      </div>
    </div>

    <div class="bottom-bar">
      <div class="add-btn" @click="goToEdit">新增收货地址</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showConfirmDialog, showToast } from 'vant'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const addresses = computed(() => userStore.addresses)

function goBack() {
  router.back()
}

function goToEdit(id) {
  if (id) {
    router.push('/address/edit?id=' + id)
  } else {
    router.push('/address/edit')
  }
}

function selectAddress(address) {
  if (route.query.select) {
    router.back()
  }
}

function setDefault(id) {
  userStore.setDefaultAddress(id)
  showToast('设置成功')
}

function deleteAddress(id) {
  showConfirmDialog({
    title: '提示',
    message: '确定删除该收货地址吗？'
  }).then(() => {
    userStore.deleteAddress(id)
    showToast('删除成功')
  }).catch(() => {})
}
</script>

<style scoped lang="less">
.address-list-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.address-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #fff;
  margin-bottom: 8px;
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
  margin-top: 8px;
  line-height: 1.5;
}

.address-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.empty-state {
  text-align: center;
  padding-top: 100px;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background-color: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.add-btn {
  height: 44px;
  line-height: 44px;
  text-align: center;
  background-color: #ff5000;
  color: #fff;
  border-radius: 22px;
  font-size: 15px;
}
</style>
