import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Minus, Plus } from 'lucide-react';
import { Badge, Card } from '../../components/common';
import { useAppStore } from '../../store';

export const BuyerCreateOffer: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { livestock, addOffer, currentUser } = useAppStore();
  
  const item = livestock.find(l => l.id === id);

  const [quantity, setQuantity] = useState(item?.quantity || 1);
  const [pricePerHead, setPricePerHead] = useState(item?.priceExpected?.toString() || '');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-gray-600">未找到该货源</p>
        </div>
      </div>
    );
  }

  const totalPrice = parseFloat(pricePerHead || '0') * quantity;
  const priceDiff = item.priceExpected - parseFloat(pricePerHead || '0');
  const diffPercent = item.priceExpected > 0 
    ? ((priceDiff / item.priceExpected) * 100).toFixed(1) 
    : '0';

  const handleSubmit = () => {
    if (!pricePerHead || parseFloat(pricePerHead) <= 0) {
      alert('请输入报价');
      return;
    }
    if (quantity <= 0 || quantity > item.quantity) {
      alert('请输入正确的数量');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      const newOffer = {
        id: `o${Date.now()}`,
        livestockId: item.id,
        livestock: item,
        buyerId: currentUser?.id || 'b001',
        buyerName: currentUser?.realName || '采购商',
        buyerCompany: '草原肉业集团',
        priceOffered: parseFloat(pricePerHead),
        quantity,
        message,
        status: 'pending' as const,
        expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
      };
      
      addOffer(newOffer);
      setIsSubmitting(false);
      alert('报价已提交，等待牧民响应！');
      navigate('/buyer/offers');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-32">
      {/* 顶部 */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center h-14 px-4 max-w-lg mx-auto">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="flex-1 text-center font-bold text-gray-800">发起报价</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* 货源信息 */}
        <Card className="p-4">
          <div className="flex gap-4">
            <img
              src={item.images[0]}
              alt={item.breed}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{item.breed}</h3>
              <p className="text-sm text-gray-500 mt-1">
                {item.quantity}头 · 均重{item.weightAvg}kg
              </p>
              <p className="text-sm text-gray-500">{item.herderRegion}</p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">牧民期望价</span>
              <span className="font-bold text-[#8B6914]">
                ¥{item.priceExpected.toLocaleString()}/{item.priceUnit}
              </span>
            </div>
          </div>
        </Card>

        {/* 报价表单 */}
        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4">您的报价</h3>
          
          {/* 数量 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600 mb-3">采购数量</label>
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100"
              >
                <Minus className="w-5 h-5 text-gray-600" />
              </button>
              <div className="text-center">
                <span className="text-3xl font-bold text-gray-800">{quantity}</span>
                <span className="text-gray-500 ml-1">头</span>
              </div>
              <button
                onClick={() => setQuantity(prev => Math.min(item.quantity, prev + 1))}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100"
              >
                <Plus className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              最多 {item.quantity} 头
            </p>
          </div>

          {/* 单价 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600 mb-3">
              单价（元/头）
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">¥</span>
              <input
                type="number"
                value={pricePerHead}
                onChange={(e) => setPricePerHead(e.target.value)}
                placeholder="请输入您的报价"
                className="w-full h-16 pl-12 pr-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-2xl font-bold"
              />
            </div>
          </div>

          {/* 报价对比 */}
          {pricePerHead && parseFloat(pricePerHead) > 0 && (
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-600">您的报价</span>
                <span className="text-xl font-bold text-[#4A7C59]">
                  ¥{parseFloat(pricePerHead).toLocaleString()}/头
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-600">采购数量</span>
                <span className="font-medium text-gray-800">{quantity}头</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                <span className="text-gray-600">采购总额</span>
                <span className="text-2xl font-bold text-[#8B6914]">
                  ¥{totalPrice.toLocaleString()}
                </span>
              </div>
              
              {priceDiff !== 0 && (
                <div className={`mt-3 p-2 rounded-lg text-sm text-center ${
                  priceDiff < 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                }`}>
                  {priceDiff < 0 
                    ? `低于期望价 ¥${Math.abs(parseFloat(diffPercent))}%`
                    : `高于期望价 ¥${parseFloat(diffPercent)}%`
                  }
                </div>
              )}
            </div>
          )}

          {/* 留言 */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-3">
              给牧民的留言（选填）
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="可以说明采购用途、交割时间安排等..."
              rows={3}
              className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none resize-none"
            />
          </div>
        </Card>

        {/* 提示 */}
        <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
          <p className="font-medium mb-1">温馨提示：</p>
          <ul className="space-y-1 text-blue-600 opacity-90">
            <li>• 报价有效期为5天</li>
            <li>• 牧民可接受、拒绝或议价</li>
            <li>• 成交后需线下验畜确认</li>
          </ul>
        </div>
      </div>

      {/* 底部固定操作栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="max-w-lg mx-auto">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !pricePerHead}
            className="w-full h-14 rounded-2xl bg-gradient-to-b from-[#4A7C59] to-[#3d6649] text-white font-bold text-lg shadow-lg disabled:opacity-50"
          >
            {isSubmitting ? '提交中...' : '提交报价'}
          </button>
        </div>
      </div>
    </div>
  );
};
