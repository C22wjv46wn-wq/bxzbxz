import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Store, Shield, ChevronRight, Sparkles } from 'lucide-react';
import { Card } from '../components/common';

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'herder',
      icon: '🐄',
      title: '牧民端',
      subtitle: '发布牛羊、接收报价',
      description: '0佣金、0入驻费，轻松卖牛羊',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      features: ['一键发布牛羊', '实时报价提醒', '安全收款提现', '语音客服支持'],
      path: '/herder/home',
    },
    {
      id: 'buyer',
      icon: '🏭',
      title: '采购方端',
      subtitle: '找货源、发起报价',
      description: '直面牧民，优质货源任选',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      features: ['精准筛选货源', '在线发起报价', '议价沟通便捷', '交易履约有保障'],
      path: '/buyer/home',
    },
    {
      id: 'admin',
      icon: '🛡️',
      title: '管理后台',
      subtitle: '平台运营管理',
      description: '全方位监管，安全可靠',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      features: ['用户资质审核', '交易流程监管', '资金安全管理', '数据统计分析'],
      path: '/admin',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF8F5] to-[#f0ebe3]">
      {/* 顶部 */}
      <div className="pt-16 pb-12 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full shadow-sm mb-6">
          <Sparkles className="w-5 h-5 text-[#4A7C59]" />
          <span className="text-sm text-gray-600">牧民 · 采购方 直连平台</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          🐄 牧民牛羊直连交易系统
        </h1>
        <p className="text-gray-500 max-w-md mx-auto">
          剔除中间商，实现牧民与采购方直接交易
        </p>
        
        {/* 核心优势 */}
        <div className="flex justify-center gap-6 mt-8">
          {[
            { icon: '💰', text: '零佣金' },
            { icon: '📱', text: '极简操作' },
            { icon: '🔒', text: '资金安全' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-lg">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 角色选择卡片 */}
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <Card
              key={role.id}
              className={`overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-all duration-300 animate-fadeIn stagger-${index + 1}`}
              onClick={() => navigate(role.path)}
            >
              {/* 卡片头部 */}
              <div className={`h-32 bg-gradient-to-br ${role.color} flex items-center justify-center relative overflow-hidden`}>
                {/* 装饰背景 */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/20" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-white/10" />
                </div>
                <span className="text-6xl relative z-10">{role.icon}</span>
              </div>

              {/* 卡片内容 */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{role.title}</h3>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 mb-4">{role.subtitle}</p>
                <p className="text-xs text-gray-400 mb-4">{role.description}</p>
                
                {/* 功能特点 */}
                <div className="space-y-2">
                  {role.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm">
                      <div className={`w-1.5 h-1.5 rounded-full ${role.bgColor.replace('bg-', 'bg-').replace('-50', '-500')}`} 
                           style={{ backgroundColor: role.color.includes('green') ? '#4A7C59' : role.color.includes('blue') ? '#5B9BD5' : '#8B5CF6' }} />
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* 底部说明 */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-400">
            适配牧区低网速环境 · 老旧手机可正常使用
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 shadow-sm">Android 5.0+</span>
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 shadow-sm">iOS 10+</span>
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 shadow-sm">微信小程序</span>
          </div>
        </div>
      </div>

      {/* 背景装饰 */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#4A7C59]/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#5B9BD5]/5 blur-3xl" />
      </div>
    </div>
  );
};

export default RoleSelection;
