import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, CheckCircle, XCircle, Eye, MoreHorizontal } from 'lucide-react';
import { Card } from '../../components/common';

export const AdminUsers: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'herders' | 'buyers'>('herders');
  const [searchKeyword, setSearchKeyword] = useState('');

  const mockHerders = [
    { id: 'h001', name: '巴图尔', phone: '138****5678', region: '内蒙古 锡林郭勒盟', livestock: 45, status: 'active', verified: true },
    { id: 'h002', name: '苏德玛', phone: '137****1234', region: '新疆 巴音郭楞', livestock: 32, status: 'active', verified: true },
    { id: 'h003', name: '索南多杰', phone: '136****8765', region: '西藏 那曲', livestock: 18, status: 'inactive', verified: true },
    { id: 'h004', name: '呼格吉勒', phone: '135****4321', region: '内蒙古 呼伦贝尔', livestock: 0, status: 'pending', verified: false },
    { id: 'h005', name: '布和巴雅尔', phone: '134****9876', region: '内蒙古 锡林郭勒盟', livestock: 56, status: 'active', verified: true },
  ];

  const mockBuyers = [
    { id: 'b001', company: '草原肉业集团', contact: '张伟', phone: '139****1234', type: '屠宰加工', status: 'active', verified: true },
    { id: 'b002', company: '北方食品公司', contact: '王经理', phone: '138****5678', type: '批发商', status: 'active', verified: true },
    { id: 'b003', company: '东方牧业', contact: '李总', phone: '137****9876', type: '养殖企业', status: 'inactive', verified: true },
    { id: 'b004', company: '天山肉业', contact: '刘总', phone: '136****4321', type: '屠宰加工', status: 'pending', verified: false },
  ];

  const users = activeTab === 'herders' ? mockHerders : mockBuyers;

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
                      item.path === '/admin/users'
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
        {/* 搜索和筛选 */}
        <Card className="p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="搜索用户名称/手机号..."
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-gray-200 focus:border-[#4A7C59] focus:outline-none"
              />
            </div>
            <select className="h-10 px-4 rounded-lg border border-gray-200">
              <option>全部状态</option>
              <option>活跃</option>
              <option>不活跃</option>
              <option>待审核</option>
            </select>
          </div>
        </Card>

        {/* 用户列表 */}
        <Card>
          <div className="border-b border-gray-100">
            <div className="flex px-6 pt-4 gap-6">
              <button
                onClick={() => setActiveTab('herders')}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'herders'
                    ? 'border-[#4A7C59] text-[#4A7C59]'
                    : 'border-transparent text-gray-500'
                }`}
              >
                牧民用户 ({mockHerders.length})
              </button>
              <button
                onClick={() => setActiveTab('buyers')}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'buyers'
                    ? 'border-[#4A7C59] text-[#4A7C59]'
                    : 'border-transparent text-gray-500'
                }`}
              >
                采购商用户 ({mockBuyers.length})
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'herders' ? (
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">用户信息</th>
                    <th className="pb-3 font-medium">手机号</th>
                    <th className="pb-3 font-medium">所在地区</th>
                    <th className="pb-3 font-medium">发布数量</th>
                    <th className="pb-3 font-medium">认证状态</th>
                    <th className="pb-3 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {mockHerders.map((user) => (
                    <tr key={user.id} className="border-b border-gray-50">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-800">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-gray-600">{user.phone}</td>
                      <td className="py-4 text-sm text-gray-600">{user.region}</td>
                      <td className="py-4 text-sm text-gray-800">{user.livestock} 头</td>
                      <td className="py-4">
                        {user.verified ? (
                          <span className="flex items-center gap-1 text-green-600 text-sm">
                            <CheckCircle className="w-4 h-4" /> 已认证
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-yellow-600 text-sm">
                            <XCircle className="w-4 h-4" /> 未认证
                          </span>
                        )}
                      </td>
                      <td className="py-4">
                        <button className="text-sm text-[#4A7C59] mr-3">查看详情</button>
                        <button className="text-sm text-gray-500">禁用</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">企业信息</th>
                    <th className="pb-3 font-medium">联系人</th>
                    <th className="pb-3 font-medium">手机号</th>
                    <th className="pb-3 font-medium">企业类型</th>
                    <th className="pb-3 font-medium">认证状态</th>
                    <th className="pb-3 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {mockBuyers.map((user) => (
                    <tr key={user.id} className="border-b border-gray-50">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                            🏭
                          </div>
                          <span className="font-medium text-gray-800">{user.company}</span>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-gray-600">{user.contact}</td>
                      <td className="py-4 text-sm text-gray-600">{user.phone}</td>
                      <td className="py-4 text-sm text-gray-600">{user.type}</td>
                      <td className="py-4">
                        {user.verified ? (
                          <span className="flex items-center gap-1 text-green-600 text-sm">
                            <CheckCircle className="w-4 h-4" /> 已认证
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-yellow-600 text-sm">
                            <XCircle className="w-4 h-4" /> 待审核
                          </span>
                        )}
                      </td>
                      <td className="py-4">
                        <button className="text-sm text-[#4A7C59] mr-3">查看详情</button>
                        <button className="text-sm text-gray-500">禁用</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
};
