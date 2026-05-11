import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ChevronLeft, ChevronRight, Star, Shield, Camera } from 'lucide-react';
import { Badge, Card, BigButton } from '../../components/common';
import { useAppStore } from '../../store';

export const BuyerLivestockDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { livestock } = useAppStore();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showContactModal, setShowContactModal] = useState(false);

  const item = livestock.find(l => l.id === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-gray-600">未找到该货源</p>
          <button onClick={() => navigate('/buyer/home')} className="mt-4 text-[#4A7C59]">
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cattle': return '🐄';
      case 'sheep': return '🐑';
      case 'goat': return '🐐';
      default: return '🐄';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      {/* 图片轮播 */}
      <div className="relative bg-gray-900">
        <div className="aspect-square max-w-lg mx-auto">
          <img
            src={item.images[currentImageIndex]}
            alt={item.breed}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* 图片导航 */}
        {item.images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : item.images.length - 1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentImageIndex(prev => prev < item.images.length - 1 ? prev + 1 : 0)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
        
        {/* 返回按钮 */}
        <button
          onClick={() => navigate('/buyer/home')}
          className="absolute top-4 left-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        {/* 图片指示器 */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {item.images.map((_, idx) => (
            <div
              key={idx}
              className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* 价格卡片 */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{getCategoryIcon(item.category)}</span>
              <h1 className="text-2xl font-bold text-gray-800">{item.breed}</h1>
            </div>
            <Badge variant="success">在售</Badge>
          </div>
          
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-[#8B6914]">
              ¥{item.priceExpected.toLocaleString()}
            </span>
            <span className="text-gray-500">/{item.priceUnit}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-gray-500">数量</p>
              <p className="font-bold text-gray-800 mt-1">{item.quantity}头/只</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-gray-500">均重</p>
              <p className="font-bold text-gray-800 mt-1">{item.weightAvg}kg</p>
            </div>
          </div>
        </Card>

        {/* 详细信息 */}
        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4">详细信息</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">品类</span>
              <span className="text-gray-800">
                {item.category === 'cattle' ? '牛' : item.category === 'sheep' ? '羊' : '山羊'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">品种</span>
              <span className="text-gray-800">{item.breed}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">产地</span>
              <span className="text-gray-800">{item.herderRegion}</span>
            </div>
            {item.healthCertificate && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">健康证</span>
                <span className="text-gray-800">{item.healthCertificate}</span>
              </div>
            )}
          </div>
          
          {item.description && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-2">补充说明</p>
              <p className="text-gray-700 leading-relaxed">{item.description}</p>
            </div>
          )}
        </Card>

        {/* 牧民信息 */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">牧民信息</h3>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="w-4 h-4 text-[#4A7C59]" />
              <span className="text-[#4A7C59]">已认证</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#4A7C59] to-[#3d6649] flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {item.herderName.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-800">{item.herderName}</p>
              <p className="text-sm text-gray-500 mt-0.5">{item.herderRegion}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm text-gray-500 ml-1">5.0</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowContactModal(true)}
              className="flex-1 h-12 rounded-xl border-2 border-[#4A7C59] text-[#4A7C59] font-medium flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              联系牧民
            </button>
            <button
              onClick={() => navigate(`/buyer/offer/${item.id}`)}
              className="flex-1 h-12 rounded-xl bg-[#4A7C59] text-white font-medium"
            >
              发起报价
            </button>
          </div>
        </Card>
      </div>

      {/* 底部固定操作栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="max-w-lg mx-auto">
          <BigButton onClick={() => navigate(`/buyer/offer/${item.id}`)}>
            立即发起报价
          </BigButton>
        </div>
      </div>

      {/* 联系弹窗 */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-sm p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">联系牧民</h3>
            <div className="text-center mb-6">
              <p className="text-gray-500 mb-2">牧民电话</p>
              <p className="text-2xl font-bold text-[#4A7C59]">{item.herderPhone}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowContactModal(false)}
                className="flex-1 h-12 rounded-xl border-2 border-gray-200 font-medium"
              >
                关闭
              </button>
              <button
                onClick={() => {
                  alert(`正在拨打 ${item.herderPhone}...`);
                  setShowContactModal(false);
                }}
                className="flex-1 h-12 rounded-xl bg-[#4A7C59] text-white font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                拨打
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
