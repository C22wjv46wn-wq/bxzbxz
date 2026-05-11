import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Check, X, MessageCircle } from 'lucide-react';
import { Badge, Card, EmptyState } from '../../components/common';
import { useAppStore } from '../../store';
import { Offer } from '../../types';

export const BuyerOffers: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, offers } = useAppStore();
  
  const [activeTab, setActiveTab] = useState<'pending' | 'negotiating' | 'history'>('pending');

  const myOffers = offers.filter(o => o.buyerId === currentUser?.id);
  
  const pendingOffers = myOffers.filter(o => o.status === 'pending');
  const negotiatingOffers = myOffers.filter(o => o.status === 'negotiating');
  const historyOffers = myOffers.filter(o => ['accepted', 'rejected', 'expired'].includes(o.status));

  const getStatusInfo = (status: Offer['status']) => {
    const info: Record<Offer['status'], { label: string; variant: 'warning' | 'info' | 'success' | 'danger' | 'default' }> = {
      pending: { label: '待回复', variant: 'warning' },
      negotiating: { label: '议价中', variant: 'info' },
      accepted: { label: '已接受', variant: 'success' },
      rejected: { label: '已拒绝', variant: 'danger' },
      expired: { label: '已过期', variant: 'default' },
    };
    return info[status];
  };

  const OfferCard: React.FC<{ offer: Offer }> = ({ offer }) => {
    const statusInfo = getStatusInfo(offer.status);
    const livestockItem = offer.livestock;

    return (
      <Card className="p-4 mb-3" onClick={() => navigate(`/buyer/order/${offer.id}`)}>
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
                  {offer.quantity}头
                </p>
              </div>
              <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">牧民</p>
                <p className="text-sm font-medium text-gray-700">{livestockItem?.herderName}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">我的报价</p>
                <p className="text-lg font-bold text-[#8B6914]">
                  ¥{offer.priceOffered.toLocaleString()}
                </p>
              </div>
            </div>

            {offer.status === 'negotiating' && offer.negotiationHistory && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-1">
                  最后报价：
                  <span className={offer.negotiationHistory.at(-1)?.from === 'herder' ? 'text-green-600' : 'text-blue-600'}>
                    ¥{offer.negotiationHistory.at(-1)?.price}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* 顶部 */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex items-center h-14 px-4 max-w-lg mx-auto">
          <button onClick={() => navigate('/buyer/home')} className="w-10 h-10 flex items-center justify-center">
            <span className="text-xl">←</span>
          </button>
          <h1 className="flex-1 text-center font-bold text-gray-800">我的报价</h1>
          <div className="w-10" />
        </div>
        
        {/* Tab切换 */}
        <div className="flex px-4 pb-3">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 py-2 text-center font-medium rounded-lg ${
              activeTab === 'pending' ? 'bg-[#4A7C59] text-white' : 'text-gray-500'
            }`}
          >
            待回复 ({pendingOffers.length})
          </button>
          <button
            onClick={() => setActiveTab('negotiating')}
            className={`flex-1 py-2 text-center font-medium rounded-lg mx-2 ${
              activeTab === 'negotiating' ? 'bg-[#4A7C59] text-white' : 'text-gray-500'
            }`}
          >
            议价中 ({negotiatingOffers.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 text-center font-medium rounded-lg ${
              activeTab === 'history' ? 'bg-[#4A7C59] text-white' : 'text-gray-500'
            }`}
          >
            历史
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4">
        {activeTab === 'pending' && (
          <>
            {pendingOffers.length > 0 ? (
              pendingOffers.map(offer => <OfferCard key={offer.id} offer={offer} />)
            ) : (
              <EmptyState icon="💬" title="暂无待回复报价" description="发起报价后，等待牧民响应" />
            )}
          </>
        )}

        {activeTab === 'negotiating' && (
          <>
            {negotiatingOffers.length > 0 ? (
              negotiatingOffers.map(offer => <OfferCard key={offer.id} offer={offer} />)
            ) : (
              <EmptyState icon="🤝" title="暂无议价中的报价" description="报价被议价时会显示在这里" />
            )}
          </>
        )}

        {activeTab === 'history' && (
          <>
            {historyOffers.length > 0 ? (
              historyOffers.map(offer => <OfferCard key={offer.id} offer={offer} />)
            ) : (
              <EmptyState icon="📋" title="暂无历史报价" description="已处理完的报价会显示在这里" />
            )}
          </>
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
                tab.id === 'offers' ? 'text-[#4A7C59]' : 'text-gray-500'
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
