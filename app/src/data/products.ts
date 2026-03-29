// 产品数据库 - 包含所有产品型号信息
import { ProductInfo } from './types';

export const bomProducts: ProductInfo[] = [
  {
    model: "PDTD143ET-QR",
    brand: "NXP",
    category: "逻辑/保护器件",
    application: "汽车电子/工业",
    technology: "TVS二极管",
    year: "2023",
    stock: "现货充足",
    automotiveGrade: true,
    title: "NXP PDTD143ET-QR TVS二极管 - 汽车级 瞬态电压抑制 现货",
    description: "NXP PDTD143ET-QR是专为汽车和工业应用设计的瞬态电压抑制二极管，提供卓越的ESD保护和抗浪涌能力。",
    keywords: ["PDTD143ET-QR", "TVS二极管", "ESD保护", "汽车级", "NXP", "现货"],
    technicalSpecs: {
      package: "SOD-123",
      temperatureRange: "-55°C to +150°C",
      voltage: "6.8V",
      powerDissipation: "200W",
      clampingVoltage: "10V"
    },
    applications: ["CAN/LIN总线保护", "接口ESD防护", "工业控制", "汽车电子"],
    advantages: ["AEC-Q101认证", "极低钳位电压", "高浪涌能力", "2023年原装"]
  },
  {
    model: "BAT46WJ-QX",
    brand: "NXP",
    category: "分立器件",
    application: "消费电子/工业",
    technology: "肖特基二极管",
    year: "2023",
    stock: "现货供应",
    automotiveGrade: false,
    title: "NXP BAT46WJ-QX 肖特基二极管 - 低压降 高频整流 现货",
    description: "NXP BAT46WJ-QX是高性能肖特基二极管，具有极低正向压降和快速开关特性，适用于高频整流应用。",
    keywords: ["BAT46WJ-QX", "肖特基二极管", "高频整流", "NXP", "现货"],
    technicalSpecs: {
      package: "SOD-123",
      temperatureRange: "-65°C to +150°C",
      voltage: "30V",
      forwardCurrent: "100mA",
      forwardVoltage: "0.55V"
    },
    applications: ["高频整流", "低压降应用", "电源管理", "信号调理"],
    advantages: ["超低正向压降", "快速开关", "高可靠性", "2023年原装"]
  },
  {
    model: "74HC541PW-Q100J",
    brand: "NXP",
    category: "逻辑芯片",
    application: "汽车电子/工业",
    technology: "8路缓冲器/线驱动器",
    year: "2023",
    stock: "现货充足",
    automotiveGrade: true,
    title: "NXP 74HC541PW-Q100J 8路缓冲器 - 汽车级 总线驱动 现货",
    description: "NXP 74HC541PW-Q100J是汽车级8路缓冲器/线驱动器，符合AEC-Q100认证，适用于高速总线驱动应用。",
    keywords: ["74HC541PW-Q100J", "8路缓冲器", "汽车级逻辑芯片", "NXP", "现货"],
    technicalSpecs: {
      package: "TSSOP-20",
      temperatureRange: "-40°C to +125°C",
      voltage: "2.0V to 6.0V",
      outputCurrent: "±7.8mA",
      propagationDelay: "12ns"
    },
    applications: ["总线驱动", "信号缓冲", "电平转换", "工业控制"],
    advantages: ["AEC-Q100认证", "高驱动能力", "宽电压范围", "2023年原装"]
  },
  {
    model: "PMV37ENEAR",
    brand: "NXP",
    category: "功率器件",
    application: "汽车电子/工业",
    technology: "P沟道增强型MOSFET",
    year: "2023",
    stock: "现货供应",
    automotiveGrade: true,
    title: "NXP PMV37ENEAR P沟道MOSFET - 汽车级 电源开关 现货",
    description: "NXP PMV37ENEAR是汽车级P沟道增强型功率MOSFET，具有低导通电阻和优秀的热性能。",
    keywords: ["PMV37ENEAR", "P沟道MOSFET", "汽车级功率管", "NXP", "现货"],
    technicalSpecs: {
      package: "SOT-457",
      temperatureRange: "-40°C to +150°C",
      voltage: "-40V",
      drainCurrent: "-4.1A",
      rdson: "135mΩ"
    },
    applications: ["电源开关", "负载开关", "电机控制", "功率管理"],
    advantages: ["AEC-Q101认证", "低导通电阻", "热性能优秀", "2023年原装"]
  },
  {
    model: "PESD2CANFD24V-TR",
    brand: "NXP",
    category: "保护器件",
    application: "汽车电子",
    technology: "CAN FD总线ESD保护二极管",
    year: "2023",
    stock: "现货充足",
    automotiveGrade: true,
    title: "NXP PESD2CANFD24V-TR CAN FD ESD保护二极管 - 汽车级 高速通信 现货",
    description: "NXP PESD2CANFD24V-TR是专为汽车CAN FD总线设计的ESD保护二极管，提供卓越的静电放电保护能力。",
    keywords: ["PESD2CANFD24V-TR", "CAN FD保护", "ESD二极管", "汽车级", "NXP", "现货"],
    technicalSpecs: {
      package: "SOT-23",
      temperatureRange: "-40°C to +150°C",
      voltage: "24V",
      clampingVoltage: "38V",
      capacitance: "3.5pF"
    },
    applications: ["汽车CAN FD网络", "车载通信保护", "ESD防护", "高速接口"],
    advantages: ["AEC-Q101认证", "低电容设计", "高ESD保护等级", "2023年原装"]
  },
  {
    model: "TJA1057GTK",
    brand: "NXP",
    category: "汽车芯片",
    application: "汽车电子",
    technology: "高速CAN收发器",
    year: "2023",
    stock: "现货供应",
    automotiveGrade: true,
    title: "NXP TJA1057GTK CAN收发器 - 汽车级 高速通信 现货",
    description: "NXP TJA1057GTK是高性能汽车级CAN收发器，支持高速通信和低功耗模式，适用于现代车载网络。",
    keywords: ["TJA1057GTK", "CAN收发器", "汽车通信芯片", "NXP", "现货"],
    technicalSpecs: {
      package: "SOT-23",
      temperatureRange: "-40°C to +150°C",
      voltage: "4.5V to 5.5V",
      speed: "5Mbps",
      current: "5mA"
    },
    applications: ["车载CAN网络", "高级驾驶辅助系统", "汽车网关", "车联网"],
    advantages: ["AEC-Q100认证", "高速5Mbps", "低功耗", "2023年原装"]
  },
  {
    model: "MT40A1G16TB-062E",
    brand: "Micron",
    category: "存储芯片",
    application: "服务器/工业",
    technology: "DDR4 SDRAM",
    year: "2023",
    stock: "现货充足",
    automotiveGrade: false,
    title: "镁光 MT40A1G16TB-062E DDR4内存 - 8Gb 2666Mbps 现货",
    description: "镁光 MT40A1G16TB-062E是8Gb容量DDR4 SDRAM内存芯片，支持2666Mbps高速传输，适用于服务器和工业应用。",
    keywords: ["MT40A1G16TB-062E", "DDR4内存", "8GB", "镁光", "现货"],
    technicalSpecs: {
      package: "FBGA-96",
      temperatureRange: "0°C to +95°C",
      voltage: "1.2V",
      memory: "8Gb",
      speed: "2666Mbps"
    },
    applications: ["服务器", "工业计算机", "通信设备", "高性能计算"],
    advantages: ["高性能2666Mbps", "低功耗", "高可靠性", "2023年原装"]
  },
  {
    model: "W25Q128JVSIQ",
    brand: "Winbond",
    category: "存储芯片",
    application: "工业/消费电子",
    technology: "NOR Flash",
    year: "2023",
    stock: "现货供应",
    automotiveGrade: false,
    title: "华邦 W25Q128JVSIQ NOR Flash - 128Mb 四线SPI 现货",
    description: "华邦 W25Q128JVSIQ是128Mb容量NOR Flash存储芯片，支持四线SPI接口，适用于代码存储和启动应用。",
    keywords: ["W25Q128JVSIQ", "NOR Flash", "128Mb", "华邦", "现货"],
    technicalSpecs: {
      package: "SOIC-8",
      temperatureRange: "-40°C to +85°C",
      voltage: "2.7V to 3.6V",
      memory: "128Mb",
      interface: "四线SPI"
    },
    applications: ["代码存储", "启动芯片", "工业控制", "消费电子"],
    advantages: ["高可靠性", "快速启动", "低功耗", "2023年原装"]
  },
  {
    model: "ATA6625C-GAQW",
    brand: "Microchip",
    category: "汽车芯片",
    application: "汽车电子",
    technology: "LIN系统基础芯片",
    year: "2023",
    stock: "现货充足",
    automotiveGrade: true,
    title: "Microchip ATA6625C-GAQW LIN系统基础芯片 - 汽车级 现货",
    description: "Microchip ATA6625C-GAQW是汽车级LIN系统基础芯片，集成LIN收发器和电压调节器，适用于车载网络节点。",
    keywords: ["ATA6625C-GAQW", "LIN SBC", "汽车级芯片", "Microchip", "现货"],
    technicalSpecs: {
      package: "SOIC-14",
      temperatureRange: "-40°C to +150°C",
      voltage: "5V",
      linSpeed: "20kbps",
      current: "50mA"
    },
    applications: ["车载LIN网络", "车身控制模块", "传感器接口", "汽车电子"],
    advantages: ["AEC-Q100认证", "集成SBC", "低功耗设计", "2023年原装"]
  },
  {
    model: "VN7016AJEPTR",
    brand: "STMicroelectronics",
    category: "汽车芯片",
    application: "汽车电子",
    technology: "高端智能功率开关",
    year: "2023",
    stock: "现货供应",
    automotiveGrade: true,
    title: "ST VN7016AJEPTR 功率开关 - 汽车级 高边驱动 现货",
    description: "ST VN7016AJEPTR是汽车级高端智能功率开关，具有短路保护和诊断功能，适用于车灯和电机驱动。",
    keywords: ["VN7016AJEPTR", "功率开关", "汽车驱动芯片", "ST", "现货"],
    technicalSpecs: {
      package: "SO-8",
      temperatureRange: "-40°C to +150°C",
      voltage: "40V",
      outputCurrent: "6A",
      rdson: "100mΩ"
    },
    applications: ["车灯驱动", "电机控制", "继电器驱动", "电源管理"],
    advantages: ["AEC-Q100认证", "集成保护", "低导通电阻", "2023年原装"]
  },
  {
    model: "BCX54-10",
    brand: "Nexperia",
    category: "分立器件",
    application: "工业/消费电子",
    technology: "NPN中功率晶体管",
    year: "2023",
    stock: "现货充足",
    automotiveGrade: false,
    title: "Nexperia BCX54-10 NPN晶体管 - 中功率 通用开关 现货",
    description: "Nexperia BCX54-10是NPN中功率晶体管，具有高电流能力和低饱和电压，适用于通用开关和放大应用。",
    keywords: ["BCX54-10", "NPN晶体管", "中功率管", "Nexperia", "现货"],
    technicalSpecs: {
      package: "SOT-89",
      temperatureRange: "-55°C to +150°C",
      voltage: "45V",
      collectorCurrent: "1A",
      gain: "100"
    },
    applications: ["通用开关", "放大电路", "负载驱动", "电源管理"],
    advantages: ["高电流能力", "低饱和电压", "高增益", "2023年原装"]
  }
];

// 获取所有产品（包括现有产品和BOM产品）
export function getAllProducts(): ProductInfo[] {
  // 这里需要从 config.ts 导入现有的 productDatabase
  // 为了避免循环依赖，我们将在 App.tsx 中合并数据
  return bomProducts;
}

// 根据型号搜索产品
export function searchProductsByModel(model: string): ProductInfo[] {
  const searchTerm = model.toLowerCase().trim();
  return bomProducts.filter(product => 
    product.model.toLowerCase().includes(searchTerm)
  );
}

// 根据品牌搜索产品
export function searchProductsByBrand(brand: string): ProductInfo[] {
  const searchTerm = brand.toLowerCase().trim();
  return bomProducts.filter(product => 
    product.brand.toLowerCase().includes(searchTerm)
  );
}

// 根据应用领域搜索产品
export function searchProductsByApplication(application: string): ProductInfo[] {
  const searchTerm = application.toLowerCase().trim();
  return bomProducts.filter(product => 
    product.application.toLowerCase().includes(searchTerm)
  );
}

// 获取产品分类统计
export function getProductStats() {
  const stats = {
    total: bomProducts.length,
    byBrand: {} as Record<string, number>,
    byCategory: {} as Record<string, number>,
    byApplication: {} as Record<string, number>,
    automotiveGrade: 0,
    inStock: 0
  };

  bomProducts.forEach(product => {
    // 按品牌统计
    stats.byBrand[product.brand] = (stats.byBrand[product.brand] || 0) + 1;
    
    // 按类别统计
    stats.byCategory[product.category] = (stats.byCategory[product.category] || 0) + 1;
    
    // 按应用领域统计
    stats.byApplication[product.application] = (stats.byApplication[product.application] || 0) + 1;
    
    // 汽车级产品统计
    if (product.automotiveGrade) {

      stats.automotiveGrade++;

    }
    
    // 现货产品统计

    if (product.stock === '现货充足' || product.stock === '现货供应') {

      stats.inStock++;

    }

  });

  return stats;

}