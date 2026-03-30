import React, { useState, useEffect } from 'react';
import { icImagesConfig, ICImageConfig } from '../config';

const ICImageGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<ICImageConfig | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [displayImages, setDisplayImages] = useState<ICImageConfig[]>(icImagesConfig.images);

  // 提取所有唯一的类别
  const categories = ['all', ...new Set(icImagesConfig.images.map(img => img.category))];

  // 根据筛选类别更新显示的图片
  useEffect(() => {
    if (filterCategory === 'all') {
      setDisplayImages(icImagesConfig.images);
    } else {
      setDisplayImages(icImagesConfig.images.filter(img => img.category === filterCategory));
    }
  }, [filterCategory]);

  // 处理图片点击
  const handleImageClick = (image: ICImageConfig) => {
    setSelectedImage(image);
  };

  // 关闭详情视图
  const handleCloseDetail = () => {
    setSelectedImage(null);
  };

  // 获取类别图标
  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      'MCU': '🧠',
      '接口芯片': '🔌',
      '存储芯片': '💾',
      '电源管理': '⚡',
      '模拟芯片': '📊',
      '逻辑芯片': '🔢',
      '通信芯片': '📡',
      '传感器': '📟',
      '音频芯片': '🎵',
      '图像处理': '🖼️',
      '安全芯片': '🔒',
      '汽车芯片': '🚗',
      '工业控制': '🏭',
      '医疗芯片': '🏥',
      '物联网': '🌐',
      'AI芯片': '🤖',
      '射频芯片': '📶',
      '时钟芯片': '⏰',
      '存储控制': '🗄️'
    };
    return icons[category] || '💻';
  };

  // 获取品牌颜色
  const getBrandColor = (brand: string) => {
    const brandColors: Record<string, string> = {
      'NXP': 'bg-red-100 text-red-800',
      'TI': 'bg-blue-100 text-blue-800',
      '镁光': 'bg-purple-100 text-purple-800',
      'ADI': 'bg-green-100 text-green-800',
      'Intel': 'bg-blue-100 text-blue-800',
      'Qualcomm': 'bg-indigo-100 text-indigo-800',
      'ST': 'bg-teal-100 text-teal-800',
      'Cirrus Logic': 'bg-orange-100 text-orange-800',
      'NVIDIA': 'bg-green-100 text-green-800',
      'Infineon': 'bg-pink-100 text-pink-800',
      'Siemens': 'bg-gray-100 text-gray-800',
      'Medtronic': 'bg-red-100 text-red-800',
      'AMD': 'bg-red-100 text-red-800',
      'Marvell': 'bg-yellow-100 text-yellow-800'
    };
    return brandColors[brand] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="w-full py-16 bg-gradient-to-b from-white to-gray-50" id="ic-gallery">
      {/* 详情视图 */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{selectedImage.title}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getBrandColor(selectedImage.brand)}`}>
                      {selectedImage.brand}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                      {getCategoryIcon(selectedImage.category)} {selectedImage.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCloseDetail}
                  className="text-gray-500 hover:text-gray-700 text-2xl p-2"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="bg-gray-100 rounded-xl overflow-hidden mb-4">
                    {/* 图片占位符，实际项目中会使用真实图片 */}
                    <div className="aspect-square bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <div className="text-white text-center p-8">
                        <div className="text-6xl mb-4">💎</div>
                        <div className="text-2xl font-bold">{selectedImage.title}</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-gray-600 text-sm">
                    {selectedImage.url}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">技术规格</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">封装尺寸</div>
                        <div className="text-lg font-semibold text-gray-900">{selectedImage.dimensions}</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">引脚数量</div>
                        <div className="text-lg font-semibold text-gray-900">{selectedImage.pinCount} Pin</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">产品描述</h4>
                    <p className="text-gray-700 leading-relaxed">{selectedImage.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">应用场景</h4>
                    <div className="flex flex-wrap gap-2">
                      {['工业控制', '汽车电子', '通信设备', '消费电子', '医疗设备', '物联网'].map((app) => (
                        <span key={app} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-200">
                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                      立即询价
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 主内容 */}
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            IC芯片<span className="text-blue-600">图库</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            探索我们精选的高质量集成电路芯片，涵盖从微控制器到射频芯片的20个不同类别
          </p>
        </div>

        {/* 筛选器 */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  filterCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category === 'all' ? '全部' : `${getCategoryIcon(category)} ${category}`}
              </button>
            ))}
          </div>
          <div className="text-center mt-4 text-gray-500 text-sm">
            当前显示 {displayImages.length} 个芯片
          </div>
        </div>

        {/* 图片网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {displayImages.map((image) => (
            <div
              key={image.id}
              onClick={() => handleImageClick(image)}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2 border border-gray-100"
            >
              {/* 图片区域 */}
              <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="text-5xl mb-4">💎</div>
                    <div className="text-lg font-bold text-gray-800">{image.title}</div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getBrandColor(image.brand)}`}>
                    {image.brand}
                  </span>
                </div>
              </div>

              {/* 内容区域 */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-lg truncate">{image.title}</h3>
                  <span className="text-2xl">{getCategoryIcon(image.category)}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{image.description}</p>
                
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{image.category}</span>
                  </div>
                  <div className="text-xs">
                    {image.dimensions} • {image.pinCount} Pin
                  </div>
                </div>
              </div>

              {/* 悬停效果层 */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* 统计信息 */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{icImagesConfig.images.length}</div>
              <div className="text-gray-700">芯片型号</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{categories.length - 1}</div>
              <div className="text-gray-700">类别覆盖</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {new Set(icImagesConfig.images.map(img => img.brand)).size}
              </div>
              <div className="text-gray-700">合作品牌</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">100%</div>
              <div className="text-gray-700">原装正品</div>
            </div>
          </div>
        </div>

        {/* 技术特色 */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">技术特色</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🔬</div>
              <h4 className="font-bold text-gray-900 mb-2">高质量图片</h4>
              <p className="text-gray-600">每张图片均为高清质量，清晰展示芯片细节和封装工艺</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">📋</div>
              <h4 className="font-bold text-gray-900 mb-2">详细规格</h4>
              <p className="text-gray-600">提供完整的技术参数、应用场景和品牌信息</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="font-bold text-gray-900 mb-2">精准筛选</h4>
              <p className="text-gray-600">按类别、品牌和规格进行快速筛选，快速找到所需芯片</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICImageGallery;