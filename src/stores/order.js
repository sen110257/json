import { defineStore } from 'pinia'
import { ref } from 'vue'
import { mockOrders } from '@/mock/data'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([...mockOrders])

  function createOrder(orderData) {
    const order = {
      id: Date.now(),
      orderNo: 'ORD' + Date.now(),
      status: 'pending_payment',
      statusText: '待付款',
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      address: orderData.address,
      createTime: new Date().toLocaleString(),
      payTime: null,
      shipTime: null,
      receiveTime: null
    }
    orders.value.unshift(order)
    return order
  }

  function getOrders(status = 'all') {
    if (status === 'all') {
      return orders.value
    }
    return orders.value.filter(item => item.status === status)
  }

  function getOrderById(id) {
    return orders.value.find(item => item.id === Number(id))
  }

  function payOrder(id) {
    const order = orders.value.find(item => item.id === Number(id))
    if (order && order.status === 'pending_payment') {
      order.status = 'pending_ship'
      order.statusText = '待发货'
      order.payTime = new Date().toLocaleString()
    }
  }

  function shipOrder(id) {
    const order = orders.value.find(item => item.id === Number(id))
    if (order && order.status === 'pending_ship') {
      order.status = 'pending_receive'
      order.statusText = '待收货'
      order.shipTime = new Date().toLocaleString()
    }
  }

  function receiveOrder(id) {
    const order = orders.value.find(item => item.id === Number(id))
    if (order && order.status === 'pending_receive') {
      order.status = 'completed'
      order.statusText = '已完成'
      order.receiveTime = new Date().toLocaleString()
    }
  }

  function cancelOrder(id) {
    const order = orders.value.find(item => item.id === Number(id))
    if (order && order.status === 'pending_payment') {
      order.status = 'cancelled'
      order.statusText = '已取消'
    }
  }

  return {
    orders,
    createOrder,
    getOrders,
    getOrderById,
    payOrder,
    shipOrder,
    receiveOrder,
    cancelOrder
  }
})
