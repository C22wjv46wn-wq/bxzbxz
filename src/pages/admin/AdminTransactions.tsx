import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Eye, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card } from '../../components/common';

export const AdminTransactions: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'disputed'>('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const mockTransactions = [
    { id: 'T2024031801', herder: '巴图尔', herderPhone: '138****5678', buyer: '草原肉业', buyerPhone: '139****1234', category: '牛', quantity: 25, amount: 430000, status: 'completed', time: '2024-03-18 14:30' },
    { id: 'T2024031802', herder: '苏德玛', herderPhone: '137****1234', buyer: '北方食品', buyerPhone: '138****5678', category: '牛', quantity: 8, amount: 125000, status: 'pending', time: '2024-03-18 11:20' },
    { id: 'T2024031803', herder: '索南多杰', herderPhone: '136****8765', buyer: '东方牧业', buyerPhone: '137****9876', category: '山羊', quantity: 100, amount: 98000, status: 'completed', time: '2024-03-17 16:45' },
    { id: 'T2024031804', herder: '巴图尔', herderPhone: '138****5678', buyer: '草原肉业', buyerPhone: '139****1234', category: '羊', quantity: 200, amount: 287500, status: 'paid', time: '2024-03-17 09:15' },
    { id: 'T2024031805', herder: '苏德玛', herderPhone: '137****1234', buyer: '天山肉业', buyerPhone: '136****4321', category: '牛', quantity: 15, amount: 235000, status: 'disputed', time: '2024-03-16 14:20' },
  ];

  const getStatusInfo = (status: string) => {
    const info: Record<string, { label: string; class: string }> = {
      completed: { label: '已完成', class: 'bg-green-100 text-green-700' },
      pending: { label: '待处理', class: 'bg-yellow-100 text-yellow-700' },
      paid: { label: '已付款', class: 'bg-blue-100 text-blue-700' },
      disputed: { label: '有纠纷', class: 'bg-red-100 text-red-700' },
    };
    return info[status] || info.pending;
  };

  const filteredTransactions = mockTransactions.filter(t => {
    if (activeTab === 'pending') return t.status === 'pending';
    if (activeTab === 'disputed') return t.status === 'disputed';
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-xl font-bold text-[#4A7C59]">🐄 牧民直连 · 管理后台</h1>
              <nav className="flex gap-6">
                {[
                  { label: '数据概览', path: '/admin' },
                  { label: '用户管理', path: '/admin/users' },
                  { label: '资质审核', path: '/admin/audit' },
                  { label: '交易管理', path: '/admin/transactions' },
                  { label: '资金管理', path: '/admin/finance' },
                ].map((item) => (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`py-5 px-1 text-sm font-medium border-b-2 transition-colors ${
                      item.path === '/admin/transactions'
                        ? 'border-[#4A7C59] text-[#4A7C59]'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Card className="mb-6 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  placeholder="搜索订单号/用户..."
                  className="w-80 h-10 pl-10 pr-4 rounded-lg border border-gray-200 focus:border-[#4A7C59] focus:outline-none"
                />
              </div>
              <div className="flex gap-2">
                {[
                  { id: 'all', label: '全部' },
                  { id: 'pending', label: '待处理' },
                  { id: 'disputed', label: '有纠纷' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#4A7C59] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100 bg-gray-50">
                <th className="p-4 font-medium">订单号</th>
                <th className="p-4 font-medium">牧民</th>
                <th className="p-4 font-medium">采购商</th>
                <th className="p-4 font-medium">品类</th>
                <th className="p-4 font-medium">数量</th>
                <th className="p-4 font-medium">金额</th>
                <th className="p-4 font-medium">状态</th>
                <th className="p-4 font-medium">时间</th>
                <th className="p-4 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t) => {
                const statusInfo = getStatusInfo(t.status);
                return (
                  <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-600 font-mono">{t.id}</td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-gray-800">{t.herder}</p>
                      <p className="text-xs text-gray-400">{t.herderPhone}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-gray-800">{t.buyer}</p>
                      <p className="text-xs text-gray-400">{t.buyerPhone}</p>
                    </td>
                    <td className="p-4">
                      <span className="text-lg">{t.category === '牛' ? '🐄' : t.category === '羊' ? '🐑' : '🐐'}</span>
                    </td>
                    <td className="p-4 text-sm text-gray-800">{t.quantity}头</td>
                    <td className="p-4 text-sm font-bold text-[#8B6914]">¥{t.amount.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.class}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{t.time}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button className="text-sm text-[#4A7C59] flex items-center gap-1">
                          <Eye className="w-4 h-4" /> 详情
                        </button>
                        {t.status === 'disputed' && (
                          <button className="text-sm text-red-600 flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4" /> 处理
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              暂无数据
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};
