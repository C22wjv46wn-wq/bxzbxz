import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Building2, Shield, Settings, Headphones, LogOut } from 'lucide-react';
import { Badge, Card } from '../../components/common';
import { useAppStore } from '../../store';

export const BuyerMy: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, transactions } = useAppStore();
  
  const myOrders = transactions.filter(t => t.buyerId === currentUser?.id);
  const completedOrders = myOrders.filter(t => t.status === 'completed');
  const totalSpent = completedOrders.reduce((sum, t) => sum + t.finalPrice * t.quantity, 0);

  const menuItems = [
    { icon: Building2, label: '企业信息', onClick: () => alert('企业信息编辑') },
    { icon: Shield, label: '资质认证', onClick: () => alert('资质认证信息') },
    { icon: Settings, label: '设置', onClick: () => alert('设置') },
    { icon: Headphones, label: '联系客服', onClick: () => alert('客服热线：400-xxx-xxxx') },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="bg-gradient-to-r from-[#4A7C59] to-[#3d6649] text-white px-4 py-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-4">我的</h1>
          
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-4xl">🏭</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">{currentUser?.realName}</h2>
              <p className="opacity-90 mt-1">草原肉业集团</p>
              <Badge variant="success" className="mt-2">已认证企业</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-8">
        <Card className="mb-6">
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            <div className="p-4 text-center">
              <p className="text-2xl font-bold text-gray-800">{myOrders.length}</p>
              <p className="text-sm text-gray-500 mt-1">全部订单</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-2xl font-bold text-gray-800">{completedOrders.length}</p>
              <p className="text-sm text-gray-500 mt-1">已完成</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-2xl font-bold text-[#8B6914]">¥{(totalSpent / 10000).toFixed(1)}万</p>
              <p className="text-sm text-gray-500 mt-1">累计采购</p>
            </div>
          </div>
        </Card>

        <Card className="divide-y divide-gray-100 mb-6">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-gray-500" />
                <span className="font-medium text-gray-800">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </Card>

        <button
          onClick={() => {
            if (confirm('确定退出登录吗？')) {
              navigate('/');
            }
          }}
          className="w-full py-3 text-center text-gray-500 text-sm bg-white rounded-xl"
        >
          退出登录
        </button>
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
                tab.id === 'my' ? 'text-[#4A7C59]' : 'text-gray-500'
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
