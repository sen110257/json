import { defineStore } from 'pinia'
import { ref } from 'vue'
import { mockUser, mockAddresses } from '@/mock/data'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const addresses = ref([])

  function login() {
    userInfo.value = mockUser
    addresses.value = [...mockAddresses]
  }

  function logout() {
    userInfo.value = null
    addresses.value = []
  }

  function addAddress(address) {
    const id = Date.now()
    addresses.value.push({ id, ...address })
    if (address.isDefault) {
      setDefaultAddress(id)
    }
    return id
  }

  function updateAddress(id, address) {
    const index = addresses.value.findIndex(item => item.id === id)
    if (index !== -1) {
      addresses.value[index] = { ...addresses.value[index], ...address }
      if (address.isDefault) {
        setDefaultAddress(id)
      }
    }
  }

  function deleteAddress(id) {
    const index = addresses.value.findIndex(item => item.id === id)
    if (index !== -1) {
      addresses.value.splice(index, 1)
    }
  }

  function setDefaultAddress(id) {
    addresses.value.forEach(item => {
      item.isDefault = item.id === id
    })
  }

  function getDefaultAddress() {
    return addresses.value.find(item => item.isDefault) || addresses.value[0]
  }

  function getAddressById(id) {
    return addresses.value.find(item => item.id === Number(id))
  }

  const isLoggedIn = ref(true)

  return {
    userInfo,
    addresses,
    isLoggedIn,
    login,
    logout,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    getDefaultAddress,
    getAddressById
  }
})
