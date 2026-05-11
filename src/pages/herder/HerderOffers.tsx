import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, MessageCircle, ChevronRight, Phone } from 'lucide-react';
import { Header, Card, Badge, BigButton } from '../../components/common';
import { useAppStore } from '../../store';
import { Offer } from '../../types';

export const HerderOffers: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, livestock, offers, updateOfferStatus } = useAppStore();
  
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [negotiatePrice, setNegotiatePrice] = useState('');
  const [negotiateMessage, setNegotiateMessage] = useState('');
  const [showNegotiateModal, setShowNegotiateModal] = useState(false);

  const myLivestockIds = livestock.filter(l => l.userId === currentUser?.id).map(l => l.id);
  const myOffers = offers.filter(o => myLivestockIds.includes(o.livestockId));

  const pendingOffers = myOffers.filter(o => o.status === 'pending');
  const negotiatingOffers = myOffers.filter(o => o.status === 'negotiating');
  const processedOffers = myOffers.filter(o => ['accepted', 'rejected'].includes(o.status));

  const handleAccept = (offer: Offer) => {
    if (confirm(`确认接受报价 ¥${offer.priceOffered.toLocaleString()} 吗？`)) {
      updateOfferStatus(offer.id, 'accepted');
      alert('已接受报价，交易已确认！');
    }
  };

  const handleReject = (offer: Offer) => {
    if (confirm('确定拒绝此报价？')) {
      updateOfferStatus(offer.id, 'rejected');
    }
  };

  const handleNegotiate = (offer: Offer) => {
    setSelectedOffer(offer);
    setNegotiatePrice(offer.priceOffered.toString());
    setNegotiateMessage('');
    setShowNegotiateModal(true);
  };

  const submitNegotiation = () => {
    if (selectedOffer && negotiatePrice) {
      updateOfferStatus(selectedOffer.id, 'negotiating');
      setShowNegotiateModal(false);
      alert('已发送议价，请等待采购方回复');
    }
  };

  const getStatusBadge = (status: Offer['status']) => {
    const variants: Record<Offer['status'], 'warning' | 'info' | 'success' | 'danger' | 'default'> = {
      pending: 'warning',
      negotiating: 'info',
      accepted: 'success',
      rejected: 'danger',
      expired: 'default',
    };
    const labels: Record<Offer['status'], string> = {
      pending: '待处理',
      negotiating: '议价中',
      accepted: '已接受',
      rejected: '已拒绝',
      expired: '已过期',
    };
    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  const OfferCard: React.FC<{ offer: Offer }> = ({ offer }) => {
    const livestockItem = livestock.find(l => l.id === offer.livestockId);

    return (
      <Card className="p-4 mb-3" onClick={() => setSelectedOffer(offer)}>
        <div className="flex gap-4">
          {livestockItem && (
            <img
              src={livestockItem.images[0]}
              alt={livestockItem.breed}
              className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="font-bold text-gray-800">{livestockItem?.breed}</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  {livestockItem?.quantity}头 · 均重{livestockItem?.weightAvg}kg
                </p>
              </div>
              {getStatusBadge(offer.status)}
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">采购方</p>
                <p className="text-sm font-medium text-gray-700">{offer.buyerCompany}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">报价</p>
                <p className="text-lg font-bold text-[#8B6914]">
                  ¥{offer.priceOffered.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {offer.status === 'pending' && (
          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={(e) => { e.stopPropagation(); handleReject(offer); }}
              className="flex-1 h-12 rounded-xl border-2 border-gray-200 text-gray-600 font-medium flex items-center justify-center gap-2 active:bg-gray-50"
            >
              <X className="w-5 h-5" />
              拒绝
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleNegotiate(offer); }}
              className="flex-1 h-12 rounded-xl border-2 border-[#5B9BD5] text-[#5B9BD5] font-medium flex items-center justify-center gap-2 active:bg-blue-50"
            >
              <MessageCircle className="w-5 h-5" />
              议价
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleAccept(offer); }}
              className="flex-1 h-12 rounded-xl bg-[#4A7C59] text-white font-medium flex items-center justify-center gap-2 active:bg-[#3d6649]"
            >
              <Check className="w-5 h-5" />
              接受
            </button>
          </div>
        )}

        {offer.status === 'negotiating' && offer.negotiationHistory && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-2">议价记录：</p>
            <div className="space-y-2">
              {offer.negotiationHistory.slice(-2).map((msg, idx) => (
                <div key={idx} className={`flex items-center gap-2 text-sm ${msg.from === 'herder' ? 'flex-row-reverse' : ''}`}>
                  <span className={`px-3 py-1.5 rounded-lg ${
                    msg.from === 'herder' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    ¥{msg.price} {msg.message && `- ${msg.message}`}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); handleAccept({...offer, status: 'accepted'} as Offer); }}
              className="w-full mt-3 h-10 rounded-lg bg-[#4A7C59] text-white text-sm font-medium"
            >
              按最新议价确认成交
            </button>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      <Header 
        title="报价管理" 
        showBack 
        onBack={() => navigate('/herder/home')}
      />
      
      <div className="max-w-lg mx-auto px-4 py-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-[#faad14]">{pendingOffers.length}</p>
            <p className="text-xs text-gray-500 mt-1">待处理</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-[#5B9BD5]">{negotiatingOffers.length}</p>
            <p className="text-xs text-gray-500 mt-1">议价中</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-[#52c41a]">{processedOffers.length}</p>
            <p className="text-xs text-gray-500 mt-1">已处理</p>
          </Card>
        </div>

        {/* 待处理报价 */}
        {pendingOffers.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#faad14] rounded-full animate-pulse" />
              待处理报价 ({pendingOffers.length})
            </h3>
            {pendingOffers.map(offer => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        )}

        {/* 议价中的报价 */}
        {negotiatingOffers.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">议价中 ({negotiatingOffers.length})</h3>
            {negotiatingOffers.map(offer => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        )}

        {/* 已处理的报价 */}
        {processedOffers.length > 0 && (
          <div>
            <h3 className="font-bold text-gray-800 mb-3">已处理</h3>
            {processedOffers.map(offer => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        )}

        {/* 空状态 */}
        {myOffers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <span className="text-6xl mb-4">📭</span>
            <h3 className="text-lg font-medium text-gray-700">暂无报价</h3>
            <p className="text-sm text-gray-500 mt-2">发布牛羊后，采购方会在这里给您报价</p>
            <button
              onClick={() => navigate('/herder/release')}
              className="mt-4 px-6 py-3 bg-[#4A7C59] text-white rounded-xl font-medium"
            >
              立即发布
            </button>
          </div>
        )}
      </div>

      {/* 议价弹窗 */}
      {showNegotiateModal && selectedOffer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 animate-slideUp">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-4">发起议价</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">采购方报价</p>
                <p className="text-2xl font-bold text-[#8B6914]">
                  ¥{selectedOffer.priceOffered.toLocaleString()}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">您的还价</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">¥</span>
                  <input
                    type="number"
                    value={negotiatePrice}
                    onChange={(e) => setNegotiatePrice(e.target.value)}
                    className="w-full h-14 pl-10 pr-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">留言（选填）</label>
                <textarea
                  value={negotiateMessage}
                  onChange={(e) => setNegotiateMessage(e.target.value)}
                  placeholder="说明您的价格理由..."
                  rows={3}
                  className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowNegotiateModal(false)}
                  className="flex-1 h-14 rounded-xl border-2 border-gray-200 font-medium text-gray-600"
                >
                  取消
                </button>
                <button
                  onClick={submitNegotiation}
                  className="flex-1 h-14 rounded-xl bg-[#5B9BD5] text-white font-medium"
                >
                  发送议价
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
