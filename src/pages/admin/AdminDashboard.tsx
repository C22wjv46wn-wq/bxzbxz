import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Package, DollarSign, BarChart3, AlertCircle, CheckCircle,
  TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { Card } from '../../components/common';
import { mockStatistics } from '../../data/mockData';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const stats = mockStatistics;

  const statCards = [
    { 
      label: '总用户数', 
      value: stats.totalUsers.toLocaleString(), 
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    { 
      label: '牧民数量', 
      value: stats.herderCount.toLocaleString(), 
      change: '+8.3%',
      trend: 'up',
      icon: Users,
      color: 'from-green-500 to-green-600'
    },
    { 
      label: '采购商数量', 
      value: stats.buyerCount.toLocaleString(), 
      change: '+15.2%',
      trend: 'up',
      icon: Users,
      color: 'from-purple-500 to-purple-600'
    },
    { 
      label: '在售牛羊', 
      value: stats.totalLivestock.toLocaleString(), 
      change: '-2.1%',
      trend: 'down',
      icon: Package,
      color: 'from-orange-500 to-orange-600'
    },
  ];

  const recentTransactions = [
    { id: 'T2024031801', herder: '巴图尔', buyer: '草原肉业', amount: 430000, status: 'completed' },
    { id: 'T2024031802', herder: '苏德玛', buyer: '北方食品', amount: 125000, status: 'pending' },
    { id: 'T2024031803', herder: '索南多杰', buyer: '东方牧业', amount: 98000, status: 'completed' },
    { id: 'T2024031804', herder: '巴图尔', buyer: '草原肉业', amount: 287500, status: 'paid' },
  ];

  const pendingAudits = [
    { id: 'A001', type: 'herder', name: '呼格吉勒', phone: '139****1234', time: '10分钟前' },
    { id: 'A002', type: 'buyer', name: '天山肉业', contact: '李总', time: '30分钟前' },
    { id: 'A003', type: 'herder', name: '布和巴雅尔', phone: '138****5678', time: '1小时前' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 顶部导航 */}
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
                      item.path === '/admin'
                        ? 'border-[#4A7C59] text-[#4A7C59]'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">管理员</span>
              <div className="w-10 h-10 rounded-full bg-[#4A7C59] flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.label} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  <div className={`flex items-center gap-1 mt-2 text-sm ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{stat.change}</span>
                    <span className="text-gray-400">较上月</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* 交易总额 */}
          <Card className="p-6 col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800">交易概览</h3>
              <select className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm">
                <option>近7天</option>
                <option>近30天</option>
                <option>近90天</option>
              </select>
            </div>
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">总成交量</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.totalTransactions.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-1">+18.2%</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">总成交额</p>
                <p className="text-2xl font-bold text-[#8B6914] mt-1">
                  ¥{(stats.totalTransactionAmount / 10000).toFixed(0)}万
                </p>
                <p className="text-sm text-green-600 mt-1">+22.5%</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">待处理提现</p>
                <p className="text-2xl font-bold text-[#5B9BD5] mt-1">{stats.pendingWithdrawals}</p>
                <p className="text-sm text-orange-500 mt-1">需审核</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">纠纷订单</p>
                <p className="text-2xl font-bold text-red-500 mt-1">2</p>
                <p className="text-sm text-red-500 mt-1">处理中</p>
              </div>
            </div>
            
            {/* 模拟图表 */}
            <div className="h-48 flex items-end gap-2">
              {[65, 80, 45, 90, 75, 85, 95].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-[#4A7C59] to-[#5B9BD5] rounded-t-lg" style={{ height: `${h}%` }}>
                  <div className="w-full h-full bg-white/20 rounded-t-lg" style={{ height: `${100 - h}%` }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>3/12</span>
              <span>3/13</span>
              <span>3/14</span>
              <span>3/15</span>
              <span>3/16</span>
              <span>3/17</span>
              <span>3/18</span>
            </div>
          </Card>

          {/* 待审核 */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">待审核</h3>
              <button 
                onClick={() => navigate('/admin/audit')}
                className="text-sm text-[#4A7C59]"
              >
                查看全部
              </button>
            </div>
            <div className="space-y-3">
              {pendingAudits.map((audit) => (
                <div key={audit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      audit.type === 'herder' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {audit.type === 'herder' ? '🐄' : '🏭'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{audit.name}</p>
                      <p className="text-xs text-gray-500">
                        {audit.type === 'herder' ? audit.phone : audit.contact}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-gray-400">{audit.time}</span>
                    <button 
                      onClick={() => navigate('/admin/audit')}
                      className="mt-1 px-3 py-1 bg-[#4A7C59] text-white text-xs rounded-lg"
                    >
                      审核
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* 最新交易 */}
        <Card className="mt-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">最新交易</h3>
            <button 
              onClick={() => navigate('/admin/transactions')}
              className="text-sm text-[#4A7C59]"
            >
              查看全部
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">订单号</th>
                <th className="pb-3 font-medium">牧民</th>
                <th className="pb-3 font-medium">采购商</th>
                <th className="pb-3 font-medium">金额</th>
                <th className="pb-3 font-medium">状态</th>
                <th className="pb-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((t) => (
                <tr key={t.id} className="border-b border-gray-50">
                  <td className="py-4 text-sm text-gray-600">{t.id}</td>
                  <td className="py-4 text-sm text-gray-800">{t.herder}</td>
                  <td className="py-4 text-sm text-gray-800">{t.buyer}</td>
                  <td className="py-4 text-sm font-bold text-[#8B6914]">¥{t.amount.toLocaleString()}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      t.status === 'completed' ? 'bg-green-100 text-green-700' :
                      t.status === 'paid' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {t.status === 'completed' ? '已完成' : t.status === 'paid' ? '已付款' : '待处理'}
                    </span>
                  </td>
                  <td className="py-4">
                    <button className="text-sm text-[#4A7C59]">查看详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  );
};
