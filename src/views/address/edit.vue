<template>
  <div class="page-container address-edit-page">
    <van-nav-bar
      :title="isEdit ? '编辑地址' : '新增地址'"
      fixed
      left-arrow
      @click-left="goBack"
    />

    <div class="page-content" style="padding-top: 46px; padding-bottom: 70px;">
      <van-form @submit="onSubmit">
        <van-cell-group inset>
          <van-field
            v-model="form.name"
            name="name"
            label="收货人"
            placeholder="请输入收货人姓名"
            :rules="[{ required: true, message: '请输入收货人姓名' }]"
          />
          <van-field
            v-model="form.phone"
            name="phone"
            label="手机号码"
            placeholder="请输入手机号码"
            :rules="[{ required: true, message: '请输入手机号码' }]"
          />
          <van-field
            v-model="regionValue"
            name="region"
            label="所在地区"
            placeholder="请选择省/市/区"
            is-link
            readonly
            :rules="[{ required: true, message: '请选择所在地区' }]"
            @click="showAreaPicker = true"
          />
          <van-field
            v-model="form.detail"
            name="detail"
            label="详细地址"
            placeholder="请输入详细地址"
            type="textarea"
            :rules="[{ required: true, message: '请输入详细地址' }]"
          />
        </van-cell-group>

        <van-cell-group inset class="default-group">
          <van-cell title="设为默认地址">
            <template #right-icon>
              <van-switch v-model="form.isDefault" size="20" />
            </template>
          </van-cell>
        </van-cell-group>

        <div class="submit-area">
          <van-button round block type="danger" native-type="submit" :loading="submitting">
            保存
          </van-button>
        </div>
      </van-form>
    </div>

    <van-popup
      v-model:show="showAreaPicker"
      round
      position="bottom"
      :style="{ height: '50%' }"
    >
      <van-area
        title="选择地区"
        :area-list="areaList"
        @confirm="onAreaConfirm"
        @cancel="showAreaPicker = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const submitting = ref(false)
const showAreaPicker = ref(false)
const selectedRegion = ref([])

const areaList = {
  province_list: {
    '110000': '北京市',
    '310000': '上海市',
    '440000': '广东省',
    '330000': '浙江省',
    '320000': '江苏省'
  },
  city_list: {
    '110100': '北京市',
    '310100': '上海市',
    '440300': '深圳市',
    '440100': '广州市',
    '330100': '杭州市',
    '320100': '南京市'
  },
  county_list: {
    '110101': '东城区',
    '110105': '朝阳区',
    '110106': '丰台区',
    '110108': '海淀区',
    '310101': '黄浦区',
    '310104': '徐汇区',
    '310105': '长宁区',
    '310106': '静安区',
    '440303': '罗湖区',
    '440304': '福田区',
    '440305': '南山区',
    '440306': '宝安区',
    '440103': '荔湾区',
    '440104': '越秀区',
    '440105': '海珠区',
    '440106': '天河区',
    '330102': '上城区',
    '330103': '拱墅区',
    '330104': '江干区',
    '330106': '西湖区',
    '320102': '玄武区',
    '320104': '秦淮区',
    '320105': '建邺区',
    '320106': '鼓楼区'
  }
}

const isEdit = computed(() => !!route.query.id)

const form = ref({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  isDefault: false
})

const regionValue = computed(() => {
  if (form.value.province && form.value.city && form.value.district) {
    return `${form.value.province} ${form.value.city} ${form.value.district}`
  }
  return ''
})

function goBack() {
  router.back()
}

function onAreaConfirm(values) {
  selectedRegion.value = values
  form.value.province = values[0]?.name || ''
  form.value.city = values[1]?.name || ''
  form.value.district = values[2]?.name || ''
  showAreaPicker.value = false
}

function loadAddress() {
  if (route.query.id) {
    const address = userStore.getAddressById(route.query.id)
    if (address) {
      form.value = {
        name: address.name,
        phone: address.phone,
        province: address.province,
        city: address.city,
        district: address.district,
        detail: address.detail,
        isDefault: address.isDefault
      }
    }
  }
}

function onSubmit(values) {
  submitting.value = true

  setTimeout(() => {
    submitting.value = false

    const addressData = {
      name: form.value.name,
      phone: form.value.phone,
      province: form.value.province,
      city: form.value.city,
      district: form.value.district,
      detail: form.value.detail,
      isDefault: form.value.isDefault
    }

    if (isEdit.value) {
      userStore.updateAddress(Number(route.query.id), addressData)
      showToast('修改成功')
    } else {
      userStore.addAddress(addressData)
      showToast('添加成功')
    }

    router.back()
  }, 500)
}

onMounted(() => {
  loadAddress()
})
</script>

<style scoped lang="less">
.address-edit-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.default-group {
  margin-top: 12px;
}

.submit-area {
  padding: 24px 16px;
}
</style>
