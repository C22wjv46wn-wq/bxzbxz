import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Phone, MessageCircle, ChevronRight, Grid, List } from 'lucide-react';
import { Badge } from '../../components/common';
import { useAppStore } from '../../store';
import { Livestock } from '../../types';

export const BuyerHome: React.FC = () => {
  const navigate = useNavigate();
  const { livestock, currentUser } = useAppStore();
  
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  const categories = [
    { value: 'all', label: '全部', icon: '🐄' },
    { value: 'cattle', label: '牛', icon: '🐄' },
    { value: 'sheep', label: '羊', icon: '🐑' },
    { value: 'goat', label: '山羊', icon: '🐐' },
  ];

  const filteredLivestock = livestock.filter(l => {
    const matchCategory = selectedCategory === 'all' || l.category === selectedCategory;
    const matchSearch = !searchKeyword || 
      l.breed.includes(searchKeyword) || 
      l.herderRegion.includes(searchKeyword) ||
      l.description?.includes(searchKeyword);
    return matchCategory && matchSearch && l.status === 'on_sale';
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cattle': return '🐄';
      case 'sheep': return '🐑';
      case 'goat': return '🐐';
      default: return '🐄';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 顶部搜索区域 */}
      <div className="bg-gradient-to-r from-[#4A7C59] to-[#3d6649] text-white px-4 py-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">找货源</h1>
            <div className="flex items-center gap-3">
              <span className="text-sm opacity-90">{currentUser?.realName}</span>
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-lg">🏭</span>
              </div>
            </div>
          </div>
          
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="搜索牛羊品种、地区..."
              className="w-full h-12 pl-12 pr-4 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 分类标签 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-4 py-3 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat.value
                    ? 'bg-[#4A7C59] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{cat.icon}</span>
                <span className="font-medium">{cat.label}</span>
              </button>
            ))}
            <div className="flex-1" />
            <button
              onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200"
            >
              {viewMode === 'list' ? (
                <Grid className="w-5 h-5 text-gray-600" />
              ) : (
                <List className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 货源列表 */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <p className="text-sm text-gray-500 mb-4">共找到 {filteredLivestock.length} 条货源</p>
        
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredLivestock.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/buyer/livestock/${item.id}`)}
                className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex">
                  <img
                    src={item.images[0]}
                    alt={item.breed}
                    className="w-32 h-32 object-cover flex-shrink-0"
                  />
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getCategoryIcon(item.category)}</span>
                        <h3 className="font-bold text-gray-800">{item.breed}</h3>
                      </div>
                      <Badge variant="success">在售</Badge>
                    </div>
                    
                    <p className="text-sm text-gray-500 mb-2">
                      {item.quantity}头 · 均重{item.weightAvg}kg
                    </p>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{item.herderRegion}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-bold text-[#8B6914]">
                        ¥{item.priceExpected.toLocaleString()}/{item.priceUnit}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/buyer/offer/${item.id}`);
                        }}
                        className="px-4 py-2 bg-[#4A7C59] text-white rounded-lg text-sm font-medium"
                      >
                        立即报价
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredLivestock.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/buyer/livestock/${item.id}`)}
                className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="aspect-square relative">
                  <img
                    src={item.images[0]}
                    alt={item.breed}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="success">在售</Badge>
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-lg">{getCategoryIcon(item.category)}</span>
                    <h3 className="font-bold text-gray-800 truncate">{item.breed}</h3>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{item.quantity}头 · {item.herderRegion}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-[#8B6914]">¥{item.priceExpected.toLocaleString()}</p>
                    <span className="text-xs text-[#4A7C59]">报价 →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 空状态 */}
        {filteredLivestock.length === 0 && (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="text-lg font-medium text-gray-700">未找到相关货源</h3>
            <p className="text-sm text-gray-500 mt-2">换个关键词试试吧</p>
          </div>
        )}
      </div>

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-4xl mx-auto flex justify-around py-2">
          {[
            { id: 'home', label: '首页', icon: '🏠' },
            { id: 'offers', label: '报价', icon: '💰' },
            { id: 'orders', label: '订单', icon: '📋' },
            { id: 'my', label: '我的', icon: '👤' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => navigate(`/buyer/${tab.id}`)}
              className={`flex flex-col items-center py-1 px-4 ${
                tab.id === 'home' ? 'text-[#4A7C59]' : 'text-gray-500'
              }`}
            >
              <span className="text-2xl">{tab.icon}</span>
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};
