// ============================================================================
// Configuration File for SHANGHAI RYUKEN TRADING CO.,LTD Website
// ============================================================================
// 电子元器件分销商 - 专业独立分销商

// Navigation Configuration
export interface NavigationConfig {
  logo: string;
  links: Array<{ label: string; href: string }>;
}

export const navigationConfig: NavigationConfig = {
  logo: "RYUKEN",
  links: [
    { label: "关于我们", href: "#company-profile" },
    { label: "品质保证", href: "#quality-assurance" },
    { label: "产品搜索", href: "#search" },
    { label: "合作品牌", href: "#brands" },
    { label: "热门产品", href: "#shop" },
    { label: "产品分类", href: "#shades" },
    { label: "联系我们", href: "#contact" },
  ],
};

// Hero Section Configuration
export interface HeroConfig {
  heroImage: string;
  titleText: string;
  subtitleLabel: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  heroImage: "images/hero_face.jpg",
  titleText: "RYUKEN",
  subtitleLabel: "专业电子元器件分销商",
  ctaText: "浏览产品",
};

// Manifesto Section Configuration - 关于我们
export interface ManifestoConfig {
  image: string;
  phrases: string[];
}

export const manifestoConfig: ManifestoConfig = {
  image: "images/manifesto_face.jpg",
  phrases: [
    "芯片解决方案",
    "连接器产品线",
    "全球采购网络",
    "保税物流体系",
    "客户导向",
    "技术驱动",
    "供应商审核",
    "质量管控",
    "长期合作伙伴",
  ],
};

// Product Spotlight Section Configuration - 热门产品
export interface ProductSpotlightConfig {
  productImage: string;
  portraitImage: string;
  titlePhrases: string[];
  ctaText: string;
  price: string;
}

export const productSpotlightConfig: ProductSpotlightConfig = {
  productImage: "images/real_product_8.jpg",
  portraitImage: "images/real_product_7.jpg",
  titlePhrases: [
    "集成",
    "电路",
    "微控",
    "制器",
    "逻辑",
    "芯片",
  ],
  ctaText: "立即询价",
  price: "联系我们",
};

// Texture Section Configuration - 品质保证
export interface TextureConfig {
  portraitImage: string;
  macroImage: string;
  titlePhrases: string[];
  subtitle: string;
}

export const textureConfig: TextureConfig = {
  portraitImage: "images/texture_face_side2.jpg",
  macroImage: "images/texture_lips.jpg",
  titlePhrases: [
    "精密",
    "工程",
    "品质",
    "保证",
    "每一",
    "元件",
  ],
  subtitle: "我们确保所有产品均为知名制造商的100%原装正品，符合RoHS等国际标准认证。",
};

// Quality Assurance Section Configuration
export interface QualityAssuranceConfig {
  englishTitle: string;
  chineseTitle: string;
  commitmentTitle: string;
  commitmentDescription: string;
  pillars: Array<{
    chineseTitle: string;
    englishTitle: string;
    chinesePoints: string[];
    englishPoints: string[];
  }>;
  benefits: Array<{
    chineseTitle: string;
    englishTitle: string;
    description: string;
  }>;
  closingStatement: string;
}

export const qualityAssuranceConfig: QualityAssuranceConfig = {
  englishTitle: "QUALITY ASSURANCE",
  chineseTitle: "品质保证",
  commitmentTitle: "Our Commitment to Excellence",
  commitmentDescription: "At SHANGHAI RYUKEN TRADING CO., LTD., quality is not just a process—it is the foundational promise we make to every partner. We understand that the reliability of a single component can define the success of an entire system. Therefore, we have embedded a rigorous, multi-layered quality assurance system into every step of our supply chain, ensuring that every product we deliver meets the highest expectations for performance, authenticity, and durability.",
  pillars: [
    {
      chineseTitle: "严格供应商筛选",
      englishTitle: "Rigorous Supplier Qualification",
      chinesePoints: ["我们只与经过严格审核的原厂、授权代理商及信誉卓著的制造商合作。"],
      englishPoints: ["We partner exclusively with certified original manufacturers, authorized distributors, and highly reputable factories that have passed our stringent vetting process. We evaluate their production capabilities, quality certifications (such as ISO, IATF), and long-term track record."]
    },
    {
      chineseTitle: "全流程质量控制",
      englishTitle: "End-to-End Process Control",
      chinesePoints: ["从采购、入库到出库，每个环节都设有明确的质量检查节点。我们采用专业的检测设备对关键元器件进行抽样测试，包括外观检查、电气性能测试及可焊性测试，确保产品规格与客户要求完全一致。"],
      englishPoints: ["From procurement to warehousing and final delivery, every stage has defined quality checkpoints. We employ professional testing equipment for sampling inspections, including visual inspection, electrical performance testing, and solderability testing, guaranteeing that all specifications align precisely with customer requirements."]
    },
    {
      chineseTitle: "可追溯性与正品保证",
      englishTitle: "Full Traceability & Authenticity Guarantee",
      chinesePoints: ["我们确保所有产品来源清晰、可追溯，并提供完整的原厂包装及随附文件（如原厂证明、合格证）。我们坚决杜绝任何假冒伪劣或翻新器件，保障客户的知识产权与产品安全。"],
      englishPoints: ["We ensure all components are fully traceable to their source. Products are supplied in original manufacturer packaging with complete supporting documentation (e.g., COC, Certificate of Conformity). We have a zero-tolerance policy against counterfeit, remarked, or recycled parts, safeguarding our clients' intellectual property and end-product safety."]
    },
    {
      chineseTitle: "持续改进的伙伴关系",
      englishTitle: "Continuous Improvement Partnership",
      chinesePoints: ["我们将每一次客户反馈都视为改进的机会。我们建立并维护详细的产品质量档案，与供应商就任何异常进行闭环管理，并持续优化我们的流程，致力于实现'零缺陷'的共同目标。"],
      englishPoints: ["We view every piece of client feedback as an opportunity for improvement. We maintain detailed product quality records, implement closed-loop management on any non-conformities with suppliers, and continuously refine our processes, striving for the shared goal of 'zero defects.'"]
    }
  ],
  benefits: [
    {
      chineseTitle: "风险降低",
      englishTitle: "Risk Mitigation",
      description: "我们的体系最大限度地降低了因元器件质量问题导致的工程延迟、成本超支和产品失效风险。"
    },
    {
      chineseTitle: "供应链安心",
      englishTitle: "Supply Chain Confidence",
      description: "您可以专注于核心设计与创新，而将元器件质量与可靠供应的重担交给我们。"
    },
    {
      chineseTitle: "长期价值",
      englishTitle: "Long-Term Value",
      description: "可靠的质量是建立持久合作关系的基石，我们投资的不仅是产品，更是与您共同成长的未来。"
    }
  ],
  closingStatement: "Choose SHANGHAI RYUKEN for components you can trust, from a partner you can rely on."
};

// Shade Range Section Configuration - 产品分类
export interface ShadeConfig {
  name: string;
  image: string;
  description?: string;
}

export interface ShadeRangeConfig {
  heading: string[];
  headingAccent: string;
  shades: ShadeConfig[];
  price: string;
  ctaText: string;
}

export const shadeRangeConfig: ShadeRangeConfig = {
  heading: ["产品", "分类"],
  headingAccent: "解决方案",
  shades: [
    { name: "集成电路 IC", image: "images/real_product_1.jpg", description: "MCU、DSP、FPGA、ASIC" },
    { name: "逻辑器件", image: "images/real_product_2.jpg", description: "门电路、触发器、计数器" },
    { name: "贴片元件", image: "images/real_product_3.jpg", description: "电阻、电容、电感" },
    { name: "卷带包装", image: "images/real_product_4.jpg", description: "适合SMT贴片生产" },
    { name: "ESD防护", image: "images/real_product_5.jpg", description: "防静电包装与存储" },
    { name: "TI传感器", image: "images/real_product_9.jpg", description: "温度、压力、运动传感器" },
  ],
  price: "价格优惠",
  ctaText: "立即询价",
};

// Final Statement Section Configuration
export interface FinalStatementConfig {
  image1: string;
  image2: string;
  phrases: string[];
  subtitle: string;
}

export const finalStatementConfig: FinalStatementConfig = {
  image1: "images/closing_face_1.jpg",
  image2: "images/closing_face_2.jpg",
  phrases: [
    "为您的",
    "创新",
    "赋能",
    "优质",
    "元器件",
    "始终",
    "相伴",
  ],
  subtitle: "服务领域：消费电子、汽车电子、通信设备、工业自动化、计算机外设",
};

// Contact Section Configuration
export interface ContactConfig {
  leftLinks: string[];
  formHeading: string[];
  formHeadingAccent: string;
  formDescription: string;
  emailPlaceholder: string;
  subscribeButtonText: string;
  socialLinks: Array<{ label: string; href: string }>;
  companyInfo: {
    address: string;
    email: string;
    phone?: string;
  };
  copyright: string;
  tagline: string;
}

export const contactConfig: ContactConfig = {
  leftLinks: [
    "集成电路",
    "连接器",
    "被动元件",
    "继电器与开关",
    "传感器",
    "电源模块",
  ],
  formHeading: ["联系", "我们"],
  formHeadingAccent: "获取报价",
  formDescription: "联系我们获取报价、询价和合作机会。我们提供有竞争力的价格、及时的交付和优质的客户服务。",
  emailPlaceholder: "请输入您的邮箱",
  subscribeButtonText: "发送询价",
  socialLinks: [
    { label: "微信", href: "#" },
    { label: "微博", href: "#" },
    { label: "阿里巴巴", href: "#" },
  ],
  companyInfo: {
    address: "No. 3, Building 46, Lane 339, Zhuying Road, Qingpu, Shanghai",
    email: "zchase2005@163.com",
  },
  copyright: "© 2024 SHANGHAI RYUKEN TRADING CO.,LTD 版权所有",
  tagline: "客户导向 · 技术驱动 · 值得信赖",
};

// Brands Section Configuration - 合作品牌
export interface BrandConfig {
  name: string;
  logo: string;
  href: string;
}

export interface BrandsSectionConfig {
  heading: string[];
  headingAccent: string;
  description: string;
  brands: BrandConfig[];
}

export const brandsSectionConfig: BrandsSectionConfig = {
  heading: ["授权", "分销"],
  headingAccent: "品牌",
  description: "我们与全球领先的半导体和电子元器件制造商合作，提供具有完整可追溯性的正品产品。",
  brands: [
    { name: "ROHM", logo: "images/brands/rohm.png", href: "#" },
    { name: "HIROSE", logo: "images/brands/hirose.jpg", href: "#" },
    { name: "JST", logo: "images/brands/jst.png", href: "#" },
    { name: "TDK-Lambda", logo: "images/brands/tdk-lambda.gif", href: "#" },
    { name: "EPSON", logo: "images/brands/epson.png", href: "#" },
    { name: "ALPS ALPINE", logo: "images/brands/alpsalpine.gif", href: "#" },
    { name: "AMPHENOL", logo: "images/brands/amphenol.png", href: "#" },
    { name: "ABLIC", logo: "images/brands/ablic.png", href: "#" },
    { name: "MOLEX", logo: "images/brands/molex.jpg", href: "#" },
    { name: "OMRON", logo: "images/brands/omron.png", href: "#" },
    { name: "INFINEON", logo: "images/brands/infineon.png", href: "#" },
    { name: "RENESAS", logo: "images/brands/renesas.png", href: "#" },
    { name: "TOSHIBA", logo: "images/brands/toshiba.png", href: "#" },
    { name: "SONY", logo: "images/brands/sony.jpg", href: "#" },
    { name: "CHEMI-CON", logo: "images/brands/chemicon.png", href: "#" },
    { name: "MICRON", logo: "images/brands/micron.jpg", href: "#" },
    { name: "MICROCHIP", logo: "images/brands/microchip.png", href: "#" },
    { name: "TDK", logo: "images/brands/tdk.png", href: "#" },
    { name: "MOUSER", logo: "images/brands/mouser.png", href: "#" },
    { name: "ROCHESTER", logo: "images/brands/rochester.png", href: "#" },
    { name: "E-SWITCH", logo: "images/brands/eswitch.png", href: "#" },
  ],
};

// Search Section Configuration
export interface SearchConfig {
  heading: string[];
  headingAccent: string;
  placeholder: string;
  buttonText: string;
  description: string;
  popularSearches: string[];
}

export const searchConfig: SearchConfig = {
  heading: ["搜索", "元器件"],
  headingAccent: "即刻开始",
  placeholder: "输入型号、制造商或关键词...",
  buttonText: "搜索",
  description: "搜索来自授权分销商和制造商的超过800万种电子元器件。",
  popularSearches: ["MCU", "MOSFET", "连接器", "电容", "电阻", "传感器", "IC", "模块"],
};

// Company Profile Configuration
export interface CompanyProfileConfig {
  chineseName: string;
  englishName: string;
  chineseDescription: string[];
  englishDescription: string[];
  coreBusiness: {
    title: string;
    items: string[];
  }[];
  serviceAdvantages: string[];
}

export const companyProfileConfig: CompanyProfileConfig = {
  chineseName: "SHANGHAI RYUKEN TRADING CO.,LTD（上海龙研贸易有限公司）",
  englishName: "SHANGHAI RYUKEN TRADING CO., LTD.",
  chineseDescription: [
    "上海龙研贸易有限公司是一家专注于电子元器件分销与供应链服务的专业贸易公司，总部位于上海。公司深耕集成电路（芯片）与连接器两大核心领域，致力于为全球工业控制、汽车电子、通信及消费电子客户提供高品质元件、稳定供应链与一站式技术解决方案，成为您值得信赖的长期合作伙伴。"
  ],
  englishDescription: [
    "Shanghai Ryuken Trading Co., Ltd. is a professional distributor of electronic components headquartered in Shanghai. We specialize in integrated circuits (ICs) and connectors, providing high-quality components, reliable supply chain solutions, and technical support to global customers in industrial control, automotive electronics, telecommunications, and consumer electronics. We strive to be your trusted long-term partner."
  ],
  coreBusiness: [
    {
      title: "芯片解决方案",
      items: [
        "代理分销多品牌集成电路，涵盖微控制器（MCU）、电源管理芯片（PMIC）、存储芯片、模拟芯片等",
        "广泛应用于工业控制、汽车电子、通信设备及消费电子领域"
      ]
    },
    {
      title: "连接器产品线",
      items: [
        "供应各类板对板（B2B）、线对板（Wire-to-Board）、I/O接口连接器及射频（RF）连接器",
        "满足客户在高速数据传输与精密连接方面的需求"
      ]
    }
  ],
  serviceAdvantages: [
    "公司依托上海作为国际贸易中心的区位优势，建立了高效的全球采购网络与保税物流体系",
    "我们坚持'客户导向、技术驱动'的理念，通过严格的供应商审核与质量管控流程",
    "确保元器件的可靠性与供货稳定性，旨在成为客户值得信赖的长期合作伙伴"
  ]
};

// Site Metadata
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "SHANGHAI RYUKEN TRADING CO.,LTD - 电子元器件分销商",
  description: "上海龙研贸易有限公司是一家专业的电子元器件分销商，总部位于上海。我们专注于集成电路（芯片）与连接器领域，致力于为全球工业控制、汽车电子、通信及消费电子客户提供高品质元件、稳定供应链与一站式技术解决方案，成为您值得信赖的长期合作伙伴。",
  language: "zh-CN",
};

// IC 图片展示配置
export interface ICImageConfig {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  brand: string;
  dimensions: string;
  pinCount: number;
}

export interface ICImagesConfig {
  heroImage: string;
  images: ICImageConfig[];
}

export const icImagesConfig: ICImagesConfig = {
  heroImage: "images/hero_face.jpg",
  images: [
    {
      id: "ic_001",
      title: "高性能微控制器",
      description: "ARM Cortex-M7核心，工作频率高达480MHz，适用于工业控制和汽车应用",
      url: "images/mcu_chip.jpg",
      category: "MCU",
      brand: "NXP",
      dimensions: "7x7mm",
      pinCount: 64
    },
    {
      id: "ic_002",
      title: "汽车级CAN收发器",
      description: "符合ISO11898-2标准，适用于汽车电子应用，支持高速通信",
      url: "images/can_transceiver.jpg",
      category: "接口芯片",
      brand: "TI",
      dimensions: "4x5mm",
      pinCount: 8
    },
    {
      id: "ic_003",
      title: "高速DDR4内存",
      description: "3200MHz频率，16GB容量，适用于服务器和高性能计算",
      url: "images/ddr4_memory.jpg",
      category: "存储芯片",
      brand: "镁光",
      dimensions: "30x78mm",
      pinCount: 288
    },
    {
      id: "ic_004",
      title: "电源管理IC",
      description: "高效率DC-DC转换器，支持宽电压输入范围，适用于电池供电设备",
      url: "images/power_ic.jpg",
      category: "电源管理",
      brand: "ADI",
      dimensions: "5x5mm",
      pinCount: 16
    },
    {
      id: "ic_005",
      title: "高速ADC芯片",
      description: "16位精度，采样率高达1GHz，适用于精密测量和医疗设备",
      url: "images/adc_chip.jpg",
      category: "模拟芯片",
      brand: "ADI",
      dimensions: "6x6mm",
      pinCount: 32
    },
    {
      id: "ic_006",
      title: "FPGA芯片",
      description: "高性能可编程逻辑器件，适用于通信和图像处理系统",
      url: "images/fpga_chip.jpg",
      category: "逻辑芯片",
      brand: "Intel",
      dimensions: "10x10mm",
      pinCount: 144
    },
    {
      id: "ic_007",
      title: "无线通信IC",
      description: "支持Wi-Fi 6和蓝牙5.2，适用于物联网设备和智能家居",
      url: "images/wifi_chip.jpg",
      category: "通信芯片",
      brand: "Qualcomm",
      dimensions: "3x3mm",
      pinCount: 24
    },
    {
      id: "ic_008",
      title: "传感器IC",
      description: "高精度温度传感器，适用于工业监控和环境控制系统",
      url: "images/sensor_chip.jpg",
      category: "传感器",
      brand: "ST",
      dimensions: "2x2mm",
      pinCount: 8
    },
    {
      id: "ic_009",
      title: "音频处理IC",
      description: "高品质音频解码器，支持多种音频格式和高解析度音频",
      url: "images/audio_chip.jpg",
      category: "音频芯片",
      brand: "Cirrus Logic",
      dimensions: "4x4mm",
      pinCount: 28
    },
    {
      id: "ic_010",
      title: "图像处理IC",
      description: "高性能图像处理器，适用于摄像头、视觉系统和AI应用",
      url: "images/image_processor.jpg",
      category: "图像处理",
      brand: "NVIDIA",
      dimensions: "8x8mm",
      pinCount: 64
    },
    {
      id: "ic_011",
      title: "安全加密IC",
      description: "硬件安全模块，支持多种加密算法，适用于身份认证和数据保护",
      url: "images/security_chip.jpg",
      category: "安全芯片",
      brand: "Infineon",
      dimensions: "5x5mm",
      pinCount: 32
    },
    {
      id: "ic_012",
      title: "汽车MCU",
      description: "符合AEC-Q100标准，适用于汽车电子控制系统和ADAS",
      url: "images/automotive_mcu.jpg",
      category: "汽车芯片",
      brand: "Infineon",
      dimensions: "6x6mm",
      pinCount: 48
    },
    {
      id: "ic_013",
      title: "工业PLC芯片",
      description: "工业级可编程控制器芯片，适用于自动化控制和智能制造",
      url: "images/plc_chip.jpg",
      category: "工业控制",
      brand: "Siemens",
      dimensions: "9x9mm",
      pinCount: 80
    },
    {
      id: "ic_014",
      title: "医疗设备IC",
      description: "医疗级芯片，适用于生命体征监测设备和医疗诊断系统",
      url: "images/medical_chip.jpg",
      category: "医疗芯片",
      brand: "Medtronic",
      dimensions: "3x3mm",
      pinCount: 16
    },
    {
      id: "ic_015",
      title: "物联网MCU",
      description: "低功耗MCU，适用于物联网边缘设备和无线传感器网络",
      url: "images/iot_mcu.jpg",
      category: "物联网",
      brand: "ST",
      dimensions: "4x4mm",
      pinCount: 32
    },
    {
      id: "ic_016",
      title: "AI加速芯片",
      description: "神经网络处理器，适用于AI推理、训练和边缘计算应用",
      url: "images/ai_chip.jpg",
      category: "AI芯片",
      brand: "AMD",
      dimensions: "12x12mm",
      pinCount: 128
    },
    {
      id: "ic_017",
      title: "射频IC",
      description: "高性能射频收发器，适用于5G通信和卫星通信系统",
      url: "images/rf_chip.jpg",
      category: "射频芯片",
      brand: "Qualcomm",
      dimensions: "5x5mm",
      pinCount: 40
    },
    {
      id: "ic_018",
      title: "时钟芯片",
      description: "高精度时钟发生器，适用于通信、计算和定时同步系统",
      url: "images/clock_chip.jpg",
      category: "时钟芯片",
      brand: "TI",
      dimensions: "3x3mm",
      pinCount: 8
    },
    {
      id: "ic_019",
      title: "接口转换IC",
      description: "支持多种接口转换，适用于系统集成和设备兼容性解决方案",
      url: "images/interface_chip.jpg",
      category: "接口芯片",
      brand: "NXP",
      dimensions: "4x4mm",
      pinCount: 24
    },
    {
      id: "ic_020",
      title: "存储控制器",
      description: "高性能存储控制器，适用于SSD、RAID和内存管理系统",
      url: "images/storage_controller.jpg",
      category: "存储控制",
      brand: "Marvell",
      dimensions: "8x8mm",
      pinCount: 64
    }
  ]
};
