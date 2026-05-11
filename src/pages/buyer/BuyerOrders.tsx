import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Card, EmptyState } from '../../components/common';
import { useAppStore } from '../../store';
import { Transaction } from '../../types';

export const BuyerOrders: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, transactions } = useAppStore();
  
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  const myOrders = transactions.filter(t => t.buyerId === currentUser?.id);
  
  const activeOrders = myOrders.filter(o => ['pending_payment', 'paid'].includes(o.status));
  const completedOrders = myOrders.filter(o => ['completed', 'cancelled'].includes(o.status));

  const getStatusInfo = (status: Transaction['status']) => {
    const info: Record<Transaction['status'], { label: string; variant: 'warning' | 'info' | 'success' | 'danger' | 'default' }> = {
      pending_payment: { label: '待付款', variant: 'warning' },
      paid: { label: '待交割', variant: 'info' },
      completed: { label: '已完成', variant: 'success' },
      cancelled: { label: '已取消', variant: 'danger' },
      disputed: { label: '有纠纷', variant: 'danger' },
    };
    return info[status];
  };

  const OrderCard: React.FC<{ order: Transaction }> = ({ order }) => {
    const statusInfo = getStatusInfo(order.status);
    const livestockItem = order.livestock;

    return (
      <Card className="p-4 mb-3" onClick={() => navigate(`/buyer/order/${order.id}`)}>
        <div className="flex items-start justify-between mb-3">
          <p className="text-sm text-gray-500">订单号：{order.id.slice(0, 8).toUpperCase()}</p>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>

        <div className="flex gap-3 mb-4">
          {livestockItem && (
            <img
              src={livestockItem.images[0]}
              alt={livestockItem.breed}
              className="w-20 h-20 rounded-xl object-cover"
            />
          )}
          <div className="flex-1">
            <h4 className="font-bold text-gray-800">{livestockItem?.breed}</h4>
            <p className="text-sm text-gray-500 mt-1">
              {order.quantity}头 · 均重{livestockItem?.weightAvg}kg
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400">成交金额</p>
            <p className="text-xl font-bold text-[#8B6914]">
              ¥{order.finalPrice.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">牧民</p>
            <p className="font-medium text-gray-800">{order.sellerName}</p>
          </div>
        </div>

        {order.status === 'pending_payment' && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                alert('正在唤起支付...');
              }}
              className="w-full h-12 rounded-xl bg-[#4A7C59] text-white font-medium"
            >
              立即付款
            </button>
          </div>
        )}

        {order.status === 'paid' && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                alert('正在确认交割...');
              }}
              className="w-full h-12 rounded-xl bg-[#5B9BD5] text-white font-medium"
            >
              确认交割完成
            </button>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="bg-white border-b border-gray-200">
        <div className="flex items-center h-14 px-4 max-w-lg mx-auto">
          <button onClick={() => navigate('/buyer/home')} className="w-10 h-10 flex items-center justify-center">
            <span className="text-xl">←</span>
          </button>
          <h1 className="flex-1 text-center font-bold text-gray-800">我的订单</h1>
          <div className="w-10" />
        </div>
        
        <div className="flex px-4 pb-3">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2 text-center font-medium rounded-lg ${
              activeTab === 'active' ? 'bg-[#4A7C59] text-white' : 'text-gray-500'
            }`}
          >
            进行中 ({activeOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`flex-1 py-2 text-center font-medium rounded-lg mx-2 ${
              activeTab === 'completed' ? 'bg-[#4A7C59] text-white' : 'text-gray-500'
            }`}
          >
            已完成 ({completedOrders.length})
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4">
        {activeTab === 'active' && (
          <>
            {activeOrders.length > 0 ? (
              activeOrders.map(order => <OrderCard key={order.id} order={order} />)
            ) : (
              <EmptyState icon="📋" title="暂无进行中的订单" description="发起报价并成交后会显示在这里" />
            )}
          </>
        )}

        {activeTab === 'completed' && (
          <>
            {completedOrders.length > 0 ? (
              completedOrders.map(order => <OrderCard key={order.id} order={order} />)
            ) : (
              <EmptyState icon="✅" title="暂无已完成订单" description="已完成的订单会显示在这里" />
            )}
          </>
        )}
      </div>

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
                tab.id === 'orders' ? 'text-[#4A7C59]' : 'text-gray-500'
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
