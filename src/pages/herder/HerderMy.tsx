import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Wallet, Banknote, History, Headphones, LogOut, Settings, Shield } from 'lucide-react';
import { Header, Card, Badge, BottomNav } from '../../components/common';
import { useAppStore } from '../../store';

export const HerderMy: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, wallet, transactions } = useAppStore();
  
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawLoading, setWithdrawLoading] = useState(false);

  const myTransactions = transactions.filter(t => t.sellerId === currentUser?.id);
  const completedTransactions = myTransactions.filter(t => t.status === 'completed');
  const totalEarnings = completedTransactions.reduce((sum, t) => sum + t.finalPrice * t.quantity, 0);

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      alert('请输入正确的提现金额');
      return;
    }
    if (parseFloat(withdrawAmount) > (wallet?.balance || 0)) {
      alert('提现金额不能超过可用余额');
      return;
    }

    setWithdrawLoading(true);
    setTimeout(() => {
      setWithdrawLoading(false);
      setShowWithdrawModal(false);
      setWithdrawAmount('');
      alert(`提现申请已提交，预计1-3个工作日到账`);
    }, 1500);
  };

  const menuItems = [
    { icon: Wallet, label: '我的钱包', value: `¥${(wallet?.balance || 0).toLocaleString()}`, onClick: () => setShowWithdrawModal(true), color: 'text-[#4A7C59]' },
    { icon: History, label: '交易记录', onClick: () => navigate('/herder/my-transactions'), color: 'text-gray-600' },
    { icon: Shield, label: '实名认证', onClick: () => navigate('/herder/auth'), color: 'text-gray-600' },
    { icon: Settings, label: '设置', onClick: () => alert('设置功能开发中'), color: 'text-gray-600' },
    { icon: Headphones, label: '联系客服', onClick: () => alert('客服热线：400-xxx-xxxx'), color: 'text-gray-600' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      <Header title="我的" showVoice onVoice={() => alert('语音客服即将连接...')} />
      
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* 用户信息卡片 */}
        <Card className="p-5 animate-fadeIn">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4A7C59] to-[#3d6649] flex items-center justify-center shadow-lg">
              <span className="text-white text-3xl font-bold">
                {currentUser?.realName?.charAt(0) || '牧'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800">{currentUser?.realName}</h2>
              <p className="text-sm text-gray-500 mt-1">{currentUser?.phone}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="success">已实名认证</Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-green-50 rounded-xl p-3 text-center">
              <p className="text-sm text-gray-500">可提现</p>
              <p className="text-xl font-bold text-[#4A7C59] mt-1">
                ¥{(wallet?.balance || 0).toLocaleString()}
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 text-center">
              <p className="text-sm text-gray-500">冻结中</p>
              <p className="text-xl font-bold text-[#5B9BD5] mt-1">
                ¥{(wallet?.frozenAmount || 0).toLocaleString()}
              </p>
            </div>
            <div className="bg-orange-50 rounded-xl p-3 text-center">
              <p className="text-sm text-gray-500">累计收益</p>
              <p className="text-xl font-bold text-[#8B6914] mt-1">
                ¥{totalEarnings.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        {/* 快捷操作 */}
        <Card className="p-4 animate-fadeIn stagger-1">
          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={() => setShowWithdrawModal(true)}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4A7C59] to-[#3d6649] flex items-center justify-center mb-2 shadow-md">
                <Banknote className="w-7 h-7 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">提现</span>
            </button>
            <button
              onClick={() => navigate('/herder/my-transactions')}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5B9BD5] to-[#4a8ac4] flex items-center justify-center mb-2 shadow-md">
                <History className="w-7 h-7 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">记录</span>
            </button>
            <button
              onClick={() => navigate('/herder/auth')}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B6914] to-[#7a5c12] flex items-center justify-center mb-2 shadow-md">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">认证</span>
            </button>
            <button
              onClick={() => alert('客服热线：400-xxx-xxxx')}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff4d4f] to-[#d93636] flex items-center justify-center mb-2 shadow-md">
                <Headphones className="w-7 h-7 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">客服</span>
            </button>
          </div>
        </Card>

        {/* 菜单列表 */}
        <Card className="divide-y divide-gray-100 animate-fadeIn stagger-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="font-medium text-gray-800">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && (
                  <span className="text-sm text-gray-500">{item.value}</span>
                )}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          ))}
        </Card>

        {/* 退出登录 */}
        <button
          onClick={() => {
            if (confirm('确定退出登录吗？')) {
              navigate('/');
            }
          }}
          className="w-full py-3 text-center text-gray-500 text-sm"
        >
          退出登录
        </button>

        {/* 底部提示 */}
        <p className="text-center text-xs text-gray-400">
          平台郑重承诺：零佣金、零入驻费
        </p>
      </div>
      
      <BottomNav activeTab="my" onTabChange={(tab) => navigate(`/herder/${tab}`)} />

      {/* 提现弹窗 */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 animate-slideUp">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-4">申请提现</h3>
            
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">可提现余额</p>
                <p className="text-3xl font-bold text-[#4A7C59] mt-1">
                  ¥{(wallet?.balance || 0).toLocaleString()}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">提现金额</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">¥</span>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="请输入提现金额"
                    className="w-full h-16 pl-12 pr-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-2xl font-bold"
                  />
                </div>
                <div className="flex justify-between mt-2 text-sm">
                  <button 
                    onClick={() => setWithdrawAmount((wallet?.balance || 0).toString())}
                    className="text-[#4A7C59]"
                  >
                    全部提现
                  </button>
                  <span className="text-gray-400">手续费：0元</span>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-3 text-sm text-green-700">
                提现说明：预计1-3个工作日到账，支持银行卡和微信
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="flex-1 h-14 rounded-xl border-2 border-gray-200 font-medium text-gray-600"
                >
                  取消
                </button>
                <button
                  onClick={handleWithdraw}
                  disabled={withdrawLoading || !withdrawAmount}
                  className="flex-1 h-14 rounded-xl bg-[#4A7C59] text-white font-medium disabled:opacity-50"
                >
                  {withdrawLoading ? '提交中...' : '确认提现'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
