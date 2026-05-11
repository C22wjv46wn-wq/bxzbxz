import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, MessageCircle, DollarSign, FileText, ChevronRight, TrendingUp } from 'lucide-react';
import { Header, BottomNav, Card, Badge } from '../../components/common';
import { useAppStore } from '../../store';

export const HerderHome: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, livestock, offers, transactions, unreadCount } = useAppStore();
  
  const myLivestock = livestock.filter(l => l.userId === currentUser?.id);
  const pendingOffers = offers.filter(o => 
    myLivestock.some(l => l.id === o.livestockId) && o.status === 'pending'
  );
  const activeTransactions = transactions.filter(t => 
    t.sellerId === currentUser?.id && ['paid', 'pending_payment'].includes(t.status)
  );

  const menuItems = [
    { icon: '🐄', label: '发布牛羊', path: '/herder/release', color: 'from-green-500 to-green-600' },
    { icon: '📊', label: '我的发布', path: '/herder/my-livestock', color: 'from-blue-500 to-blue-600' },
    { icon: '💬', label: '报价管理', path: '/herder/offers', color: 'from-purple-500 to-purple-600', badge: pendingOffers.length },
    { icon: '📋', label: '我的交易', path: '/herder/transaction', color: 'from-orange-500 to-orange-600', badge: activeTransactions.length },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      <Header title="牧民直连" showVoice onVoice={() => alert('语音客服即将连接...')} />
      
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* 用户信息卡片 */}
        <Card className="p-5 animate-fadeIn">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4A7C59] to-[#3d6649] flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">
                {currentUser?.realName?.charAt(0) || '牧'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800">{currentUser?.realName}</h2>
              <p className="text-sm text-gray-500 mt-1">巴彦淖尔市 · 乌拉特前旗</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="success">已实名认证</Badge>
                <Badge variant="info">优质牧民</Badge>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-gray-100">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#4A7C59]">{myLivestock.length}</p>
              <p className="text-xs text-gray-500 mt-1">在售</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#5B9BD5]">{pendingOffers.length}</p>
              <p className="text-xs text-gray-500 mt-1">待处理报价</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#8B6914]">{activeTransactions.length}</p>
              <p className="text-xs text-gray-500 mt-1">进行中</p>
            </div>
          </div>
        </Card>

        {/* 快捷功能入口 */}
        <div className="grid grid-cols-2 gap-4 animate-fadeIn stagger-1">
          {menuItems.map((item) => (
            <Card
              key={item.path}
              className="p-4"
              onClick={() => navigate(item.path)}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 shadow-lg`}>
                <span className="text-3xl">{item.icon}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-800">{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* 待处理报价提醒 */}
        {pendingOffers.length > 0 && (
          <Card className="p-4 border-l-4 border-l-[#5B9BD5] animate-fadeIn stagger-2" onClick={() => navigate('/herder/offers')}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#5B9BD5]" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">您有 {pendingOffers.length} 条新报价待处理</p>
                <p className="text-sm text-gray-500 mt-0.5">点击查看详情</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        )}

        {/* 我的发布预览 */}
        {myLivestock.length > 0 && (
          <div className="animate-fadeIn stagger-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-800">我的发布</h3>
              <button 
                onClick={() => navigate('/herder/my-livestock')}
                className="text-sm text-[#4A7C59]"
              >
                查看全部
              </button>
            </div>
            <div className="space-y-3">
              {myLivestock.slice(0, 2).map((item) => (
                <Card key={item.id} className="p-4 flex gap-4" onClick={() => navigate(`/herder/livestock/${item.id}`)}>
                  <img
                    src={item.images[0]}
                    alt={item.breed}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{item.category === 'cattle' ? '🐄' : item.category === 'sheep' ? '🐑' : '🐐'}</span>
                      <h4 className="font-medium text-gray-800">{item.breed}</h4>
                    </div>
                    <p className="text-sm text-gray-500">
                      {item.quantity}头 · 均重{item.weightAvg}kg
                    </p>
                    <p className="text-lg font-bold text-[#8B6914] mt-1">
                      ¥{item.priceExpected.toLocaleString()}/{item.priceUnit}
                    </p>
                  </div>
                  <Badge variant={item.status === 'on_sale' ? 'success' : 'warning'}>
                    {item.status === 'on_sale' ? '在售' : '已售'}
                  </Badge>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 底部语音客服入口 */}
        <Card className="p-4 bg-gradient-to-r from-[#5B9BD5] to-[#4A7C59] text-white animate-fadeIn stagger-4" onClick={() => alert('语音客服即将连接...')}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-3xl">🎧</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold">一键语音客服</h4>
              <p className="text-sm opacity-90 mt-0.5">遇到问题随时咨询</p>
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium">
              点击咨询
            </div>
          </div>
        </Card>
      </div>
      
      <BottomNav activeTab="home" onTabChange={(tab) => navigate(`/herder/${tab}`)} />
    </div>
  );
};
