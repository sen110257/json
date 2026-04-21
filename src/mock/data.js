export const mockCategories = [
  { id: 1, name: '手机数码', icon: 'phone' },
  { id: 2, name: '电脑办公', icon: 'laptop' },
  { id: 3, name: '家用电器', icon: 'tv' },
  { id: 4, name: '服装服饰', icon: 'bag' },
  { id: 5, name: '美妆护肤', icon: 'woman' },
  { id: 6, name: '食品生鲜', icon: 'coffee' },
  { id: 7, name: '家居家装', icon: 'home-o' },
  { id: 8, name: '运动户外', icon: 'friends-o' }
]

export const mockProducts = [
  {
    id: 1,
    name: 'Apple iPhone 15 Pro Max 256GB 原色钛金属',
    categoryId: 1,
    price: 9999,
    originalPrice: 10999,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20iPhone%2015%20Pro%20Max%20smartphone%20product%20photo%20professional%20studio%20shot&image_size=square',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20iPhone%2015%20Pro%20Max%20smartphone%20product%20photo%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20iPhone%2015%20Pro%20Max%20smartphone%20product%20photo%20back%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20iPhone%2015%20Pro%20Max%20smartphone%20product%20photo%20side%20view&image_size=square'
    ],
    description: 'A17 Pro芯片，钛金属设计，钛金属边框，Pro级摄像头系统，支持USB 3.0速度的USB-C接口。',
    sales: 12580,
    stock: 100,
    specs: [
      { name: '颜色', values: ['原色钛金属', '蓝色钛金属', '白色钛金属', '黑色钛金属'] },
      { name: '容量', values: ['256GB', '512GB', '1TB'] }
    ]
  },
  {
    id: 2,
    name: '华为 Mate 60 Pro 256GB 雅丹黑',
    categoryId: 1,
    price: 6999,
    originalPrice: 7499,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huawei%20Mate%2060%20Pro%20smartphone%20product%20photo%20professional%20studio&image_size=square',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huawei%20Mate%2060%20Pro%20smartphone%20front%20view%20product%20photo&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huawei%20Mate%2060%20Pro%20smartphone%20back%20view%20product%20photo&image_size=square'
    ],
    description: '麒麟芯片，卫星通话，超可靠玄武架构，超聚光主摄，灵犀通信。',
    sales: 8560,
    stock: 50,
    specs: [
      { name: '颜色', values: ['雅丹黑', '雅川青', '南糯紫', '白沙银'] },
      { name: '容量', values: ['256GB', '512GB', '1TB'] }
    ]
  },
  {
    id: 3,
    name: 'MacBook Pro 14英寸 M3 Pro芯片 18GB内存',
    categoryId: 2,
    price: 14999,
    originalPrice: 15999,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%2014%20inch%20laptop%20product%20photo%20professional%20studio&image_size=square',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%2014%20inch%20open%20view%20laptop%20product%20photo&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%2014%20inch%20closed%20view%20laptop%20product%20photo&image_size=square'
    ],
    description: 'M3 Pro芯片，18GB统一内存，512GB固态硬盘，Liquid Retina XDR显示屏，ProMotion自适应刷新率。',
    sales: 3250,
    stock: 30,
    specs: [
      { name: '颜色', values: ['深空灰', '银色'] },
      { name: '芯片', values: ['M3 Pro', 'M3 Max'] }
    ]
  },
  {
    id: 4,
    name: '小米14 Ultra 16GB+512GB 黑色',
    categoryId: 1,
    price: 5999,
    originalPrice: 6499,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiaomi%2014%20Ultra%20smartphone%20product%20photo%20professional%20studio&image_size=square',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiaomi%2014%20Ultra%20smartphone%20front%20view%20product%20photo&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiaomi%2014%20Ultra%20smartphone%20camera%20close%20up&image_size=square'
    ],
    description: '徕卡专业光学影像，骁龙8 Gen3处理器，一英寸大底主摄，可变光圈。',
    sales: 6780,
    stock: 80,
    specs: [
      { name: '颜色', values: ['黑色', '白色', '钛金属特别版'] },
      { name: '容量', values: ['256GB', '512GB', '1TB'] }
    ]
  },
  {
    id: 5,
    name: '戴森 V15 Detect 无绳吸尘器',
    categoryId: 3,
    price: 4990,
    originalPrice: 5490,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20V15%20Detect%20cordless%20vacuum%20cleaner%20product%20photo&image_size=square',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20V15%20Detect%20vacuum%20cleaner%20full%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20V15%20Detect%20vacuum%20cleaner%20accessories&image_size=square'
    ],
    description: '激光检测灰尘，压电式声学传感器，实时灰尘分析，强劲吸力，长达60分钟续航。',
    sales: 2340,
    stock: 40,
    specs: [
      { name: '颜色', values: ['金色', '黑色'] },
      { name: '配件', values: ['标准版', '完整配件版'] }
    ]
  },
  {
    id: 6,
    name: '阿迪达斯 Ultraboost 22 男子跑鞋',
    categoryId: 8,
    price: 1199,
    originalPrice: 1499,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Adidas%20Ultraboost%2022%20running%20shoes%20product%20photo%20professional%20studio&image_size=square',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Adidas%20Ultraboost%2022%20running%20shoes%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Adidas%20Ultraboost%2022%20running%20shoes%20side%20view&image_size=square'
    ],
    description: 'BOOST中底科技，Primeknit+编织鞋面，舒适透气，回弹缓震，适合日常跑步。',
    sales: 4560,
    stock: 120,
    specs: [
      { name: '颜色', values: ['黑白', '全黑', '蓝白'] },
      { name: '尺码', values: ['40', '41', '42', '43', '44'] }
    ]
  }
]

export const mockUser = {
  id: 1,
  username: '测试用户',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20portrait%20simple%20design&image_size=square',
  phone: '138****8888',
  level: 'VIP会员',
  points: 12580
}

export const mockAddresses = [
  {
    id: 1,
    name: '张三',
    phone: '13888888888',
    province: '广东省',
    city: '深圳市',
    district: '南山区',
    detail: '科技园南路88号腾讯大厦A座1001室',
    isDefault: true
  },
  {
    id: 2,
    name: '李四',
    phone: '13999999999',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '建国路88号SOHO现代城B座2002室',
    isDefault: false
  }
]

export const mockOrders = [
  {
    id: 1,
    orderNo: 'ORD1713600000000',
    status: 'pending_payment',
    statusText: '待付款',
    items: [
      {
        id: 1,
        name: 'Apple iPhone 15 Pro Max 256GB 原色钛金属',
        price: 9999,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20iPhone%2015%20Pro%20Max%20smartphone%20product%20photo%20professional%20studio%20shot&image_size=square'
      }
    ],
    totalAmount: 9999,
    address: mockAddresses[0],
    createTime: '2026-04-20 10:00:00',
    payTime: null,
    shipTime: null,
    receiveTime: null
  },
  {
    id: 2,
    orderNo: 'ORD1713500000000',
    status: 'pending_ship',
    statusText: '待发货',
    items: [
      {
        id: 2,
        name: '华为 Mate 60 Pro 256GB 雅丹黑',
        price: 6999,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huawei%20Mate%2060%20Pro%20smartphone%20product%20photo%20professional%20studio&image_size=square'
      }
    ],
    totalAmount: 6999,
    address: mockAddresses[0],
    createTime: '2026-04-19 14:30:00',
    payTime: '2026-04-19 14:35:00',
    shipTime: null,
    receiveTime: null
  },
  {
    id: 3,
    orderNo: 'ORD1713400000000',
    status: 'pending_receive',
    statusText: '待收货',
    items: [
      {
        id: 6,
        name: '阿迪达斯 Ultraboost 22 男子跑鞋',
        price: 1199,
        quantity: 2,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Adidas%20Ultraboost%2022%20running%20shoes%20product%20photo%20professional%20studio&image_size=square'
      }
    ],
    totalAmount: 2398,
    address: mockAddresses[1],
    createTime: '2026-04-18 09:00:00',
    payTime: '2026-04-18 09:05:00',
    shipTime: '2026-04-18 14:00:00',
    receiveTime: null
  },
  {
    id: 4,
    orderNo: 'ORD1713300000000',
    status: 'completed',
    statusText: '已完成',
    items: [
      {
        id: 5,
        name: '戴森 V15 Detect 无绳吸尘器',
        price: 4990,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20V15%20Detect%20cordless%20vacuum%20cleaner%20product%20photo&image_size=square'
      }
    ],
    totalAmount: 4990,
    address: mockAddresses[0],
    createTime: '2026-04-15 10:00:00',
    payTime: '2026-04-15 10:05:00',
    shipTime: '2026-04-15 14:00:00',
    receiveTime: '2026-04-17 10:30:00'
  }
]

export const mockLogistics = [
  {
    id: 1,
    orderId: 3,
    company: '顺丰速运',
    trackingNo: 'SF1234567890123',
    status: 'transporting',
    statusText: '运输中',
    currentLocation: '深圳市',
    estimatedTime: '预计明天送达',
    traces: [
      {
        time: '2026-04-20 08:30:00',
        message: '快递正在派送中，派送员：张师傅，电话：13800138000'
      },
      {
        time: '2026-04-20 07:00:00',
        message: '快递已到达【深圳市南山区营业部】'
      },
      {
        time: '2026-04-19 22:00:00',
        message: '快递已从【深圳市转运中心】发出，正在运往下一站'
      },
      {
        time: '2026-04-19 18:00:00',
        message: '快递已到达【深圳市转运中心】'
      },
      {
        time: '2026-04-19 14:00:00',
        message: '商家已发货，快递员已取件'
      }
    ]
  }
]

export const mockBanners = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ecommerce%20promotion%20banner%20smartphone%20sale%20red%20theme&image_size=landscape_16_9',
    link: '/product/1'
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ecommerce%20promotion%20banner%20electronics%20sale%20blue%20theme&image_size=landscape_16_9',
    link: '/product/3'
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ecommerce%20promotion%20banner%20fashion%20sale%20pink%20theme&image_size=landscape_16_9',
    link: '/category'
  }
]
