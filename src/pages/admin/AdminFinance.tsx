import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, CheckCircle, XCircle, DollarSign, TrendingUp, Wallet } from 'lucide-react';
import { Card } from '../../components/common';

export const AdminFinance: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'withdraw' | 'flow'>('withdraw');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const mockWithdrawals = [
    { id: 'W2024031801', user: '巴图尔', phone: '138****5678', amount: 45000, bank: '中国农业银行', account: '6228***********1234', status: 'pending', time: '2024-03-18 10:30' },
    { id: 'W2024031802', user: '苏德玛', phone: '137****1234', amount: 28000, bank: '中国建设银行', account: '6217***********5678', status: 'pending', time: '2024-03-18 09:15' },
    { id: 'W2024031803', user: '索南多杰', phone: '136****8765', amount: 15000, bank: '中国工商银行', account: '6200***********9012', status: 'completed', time: '2024-03-17 16:20' },
    { id: 'W2024031804', user: '呼格吉勒', phone: '135****4321', amount: 8500, bank: '中国农业银行', account: '6228***********3456', status: 'rejected', time: '2024-03-17 14:45', reason: '银行账号信息错误' },
  ];

  const mockFlows = [
    { id: 'F001', user: '巴图尔', type: 'income', amount: 430000, balance: 487500, desc: '交易收款-订单T2024031801', time: '2024-03-18 14:30' },
    { id: 'F002', user: '巴图尔', type: 'withdraw', amount: 45000, balance: 442500, desc: '提现申请', time: '2024-03-18 10:30' },
    { id: 'F003', user: '苏德玛', type: 'income', amount: 125000, balance: 156000, desc: '交易收款-订单T2024031802', time: '2024-03-18 11:20' },
    { id: 'F004', user: '索南多杰', type: 'income', amount: 98000, balance: 123000, desc: '交易收款-订单T2024031803', time: '2024-03-17 16:45' },
  ];

  const handleApprove = (item: any) => {
    if (confirm(`确认通过 ${item.user} 的提现申请？`)) {
      alert('已通过提现申请！');
      setSelectedItem(null);
    }
  };

  const handleReject = (item: any) => {
    const reason = prompt('请输入拒绝原因：');
    if (reason) {
      alert(`已拒绝，原因：${reason}`);
      setSelectedItem(null);
    }
  };

  const pendingWithdrawals = mockWithdrawals.filter(w => w.status === 'pending');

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
                      item.path === '/admin/finance'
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
        {/* 资金概览 */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">平台总余额</p>
                <p className="text-2xl font-bold text-gray-800">¥285.6万</p>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">今日收入</p>
                <p className="text-2xl font-bold text-green-600">¥68.5万</p>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">待处理提现</p>
                <p className="text-2xl font-bold text-orange-600">{pendingWithdrawals.length}笔</p>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">本月交易额</p>
                <p className="text-2xl font-bold text-purple-600">¥1256.8万</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* 提现/流水列表 */}
          <div className="col-span-2">
            <Card>
              <div className="border-b border-gray-100">
                <div className="flex px-6 pt-4 gap-6">
                  {[
                    { id: 'withdraw', label: '提现审核' },
                    { id: 'flow', label: '资金流水' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-[#4A7C59] text-[#4A7C59]'
                          : 'border-transparent text-gray-500'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {activeTab === 'withdraw' && (
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                        <th className="pb-3 font-medium">申请人</th>
                        <th className="pb-3 font-medium">金额</th>
                        <th className="pb-3 font-medium">银行</th>
                        <th className="pb-3 font-medium">状态</th>
                        <th className="pb-3 font-medium">时间</th>
                        <th className="pb-3 font-medium">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockWithdrawals.map((item) => (
                        <tr 
                          key={item.id} 
                          className={`border-b border-gray-50 cursor-pointer ${selectedItem?.id === item.id ? 'bg-green-50' : ''}`}
                          onClick={() => setSelectedItem(item)}
                        >
                          <td className="py-4">
                            <p className="font-medium text-gray-800">{item.user}</p>
                            <p className="text-xs text-gray-400">{item.phone}</p>
                          </td>
                          <td className="py-4 text-lg font-bold text-[#8B6914]">¥{item.amount.toLocaleString()}</td>
                          <td className="py-4 text-sm text-gray-600">{item.bank}</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              item.status === 'completed' ? 'bg-green-100 text-green-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {item.status === 'pending' ? '待审核' : item.status === 'completed' ? '已通过' : '已拒绝'}
                            </span>
                          </td>
                          <td className="py-4 text-sm text-gray-500">{item.time}</td>
                          <td className="py-4">
                            {item.status === 'pending' ? (
                              <div className="flex gap-2">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleApprove(item); }}
                                  className="px-3 py-1 bg-green-500 text-white text-xs rounded-lg"
                                >
                                  通过
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleReject(item); }}
                                  className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg"
                                >
                                  拒绝
                                </button>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeTab === 'flow' && (
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                        <th className="pb-3 font-medium">用户</th>
                        <th className="pb-3 font-medium">类型</th>
                        <th className="pb-3 font-medium">金额</th>
                        <th className="pb-3 font-medium">余额</th>
                        <th className="pb-3 font-medium">说明</th>
                        <th className="pb-3 font-medium">时间</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockFlows.map((item) => (
                        <tr key={item.id} className="border-b border-gray-50">
                          <td className="py-4 font-medium text-gray-800">{item.user}</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item.type === 'income' ? 'bg-green-100 text-green-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {item.type === 'income' ? '收入' : '提现'}
                            </span>
                          </td>
                          <td className={`py-4 text-lg font-bold ${
                            item.type === 'income' ? 'text-green-600' : 'text-orange-600'
                          }`}>
                            {item.type === 'income' ? '+' : '-'}¥{item.amount.toLocaleString()}
                          </td>
                          <td className="py-4 text-sm text-gray-600">¥{item.balance.toLocaleString()}</td>
                          <td className="py-4 text-sm text-gray-600">{item.desc}</td>
                          <td className="py-4 text-sm text-gray-500">{item.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </Card>
          </div>

          {/* 详情面板 */}
          <div>
            <Card className="sticky top-24">
              {selectedItem ? (
                <>
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-bold text-gray-800">提现详情</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">申请人</p>
                      <p className="font-medium">{selectedItem.user}</p>
                      <p className="text-sm text-gray-500">{selectedItem.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">提现金额</p>
                      <p className="text-2xl font-bold text-[#8B6914]">¥{selectedItem.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">银行</p>
                      <p className="font-medium">{selectedItem.bank}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">银行账号</p>
                      <p className="font-mono">{selectedItem.account}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">申请时间</p>
                      <p className="font-medium">{selectedItem.time}</p>
                    </div>
                    {selectedItem.reason && (
                      <div className="bg-red-50 p-3 rounded-lg">
                        <p className="text-xs text-red-600 mb-1">拒绝原因</p>
                        <p className="text-sm text-red-700">{selectedItem.reason}</p>
                      </div>
                    )}
                  </div>
                  {selectedItem.status === 'pending' && (
                    <div className="p-4 border-t border-gray-100 flex gap-3">
                      <button
                        onClick={() => handleReject(selectedItem)}
                        className="flex-1 h-12 rounded-xl border-2 border-red-200 text-red-600 font-medium"
                      >
                        拒绝
                      </button>
                      <button
                        onClick={() => handleApprove(selectedItem)}
                        className="flex-1 h-12 rounded-xl bg-[#4A7C59] text-white font-medium"
                      >
                        通过
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-8 text-center text-gray-400">
                  <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>点击左侧列表查看详情</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
