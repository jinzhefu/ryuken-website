// 产品信息接口
export interface ProductInfo {
  model: string;
  brand: string;
  category: string;
  application: string;
  technology: string;
  year: string;
  stock: string;
  automotiveGrade: boolean;
  title: string;
  description: string;
  keywords: string[];
  technicalSpecs: {
    package: string;
    temperatureRange: string;
    voltage: string;
    [key: string]: string | number;
  };
  applications: string[];
  advantages: string[];
}

// 产品筛选条件
export interface ProductFilter {
  brand?: string[];
  category?: string[];
  application?: string[];
  year?: string[];
  stock?: string[];
  automotiveGrade?: boolean;
  searchTerm?: string;
}

// 产品统计信息
export interface ProductStats {
  total: number;
  byBrand: Record<string, number>;
  byCategory: Record<string, number>;
  byApplication: Record<string, number>;
  automotiveGrade: number;
  inStock: number;
}