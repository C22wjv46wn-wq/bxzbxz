import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Eye, Image, AlertTriangle } from 'lucide-react';
import { Card } from '../../components/common';

export const AdminAudit: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const mockPendingAudits = [
    {
      id: 'a001',
      type: 'herder',
      name: '呼格吉勒',
      phone: '13912345678',
      region: '内蒙古 呼伦贝尔市',
      idCardFront: 'https://picsum.photos/400/250?random=1',
      idCardBack: 'https://picsum.photos/400/250?random=2',
      pasturePhotos: [
        'https://picsum.photos/400/300?random=3',
        'https://picsum.photos/400/300?random=4',
      ],
      submitTime: '2024-03-18 14:30',
    },
    {
      id: 'a002',
      type: 'buyer',
      companyName: '天山肉业有限责任公司',
      contact: '刘建国',
      phone: '13898765432',
      businessType: '牲畜屠宰',
      businessLicense: 'https://picsum.photos/400/300?random=5',
      submitTime: '2024-03-18 11:20',
    },
    {
      id: 'a003',
      type: 'herder',
      name: '布和巴雅尔',
      phone: '13456789012',
      region: '内蒙古 锡林郭勒盟',
      idCardFront: 'https://picsum.photos/400/250?random=6',
      idCardBack: 'https://picsum.photos/400/250?random=7',
      pasturePhotos: [
        'https://picsum.photos/400/300?random=8',
      ],
      submitTime: '2024-03-17 16:45',
    },
  ];

  const handleApprove = (item: any) => {
    if (confirm(`确认通过 ${item.type === 'herder' ? item.name : item.companyName} 的认证申请？`)) {
      alert('审核通过！');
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
                      item.path === '/admin/audit'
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
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              </span>
              <span className="text-gray-600">待审核：<span className="font-bold text-yellow-600">{mockPendingAudits.length}</span> 条</span>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-6">
          {/* 待审核列表 */}
          <div className="col-span-2">
            <Card>
              <div className="border-b border-gray-100">
                <div className="flex px-6 pt-4 gap-6">
                  {[
                    { id: 'pending', label: '待审核', count: mockPendingAudits.length },
                    { id: 'approved', label: '已通过', count: 45 },
                    { id: 'rejected', label: '已拒绝', count: 8 },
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
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 space-y-4">
                {activeTab === 'pending' && mockPendingAudits.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      selectedItem?.id === item.id
                        ? 'border-[#4A7C59] bg-green-50'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          item.type === 'herder' ? 'bg-green-100' : 'bg-blue-100'
                        }`}>
                          <span className="text-2xl">{item.type === 'herder' ? '🐄' : '🏭'}</span>
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">
                            {item.type === 'herder' ? item.name : item.companyName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {item.type === 'herder' ? item.phone : item.contact}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-400">{item.submitTime}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {item.type === 'herder' && (
                        <>
                          <div className="flex-1 h-16 rounded-lg bg-gray-100 overflow-hidden">
                            <img src={item.idCardFront} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 h-16 rounded-lg bg-gray-100 overflow-hidden">
                            <img src={item.idCardBack} alt="" className="w-full h-full object-cover" />
                          </div>
                        </>
                      )}
                      {item.type === 'buyer' && (
                        <div className="flex-1 h-16 rounded-lg bg-gray-100 overflow-hidden">
                          <img src={item.businessLicense} alt="" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {activeTab !== 'pending' && (
                  <div className="text-center py-12 text-gray-400">
                    暂无数据
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* 审核详情 */}
          <div>
            <Card className="sticky top-24">
              {selectedItem ? (
                <>
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-bold text-gray-800">审核详情</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    {selectedItem.type === 'herder' ? (
                      <>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">姓名</p>
                          <p className="font-medium">{selectedItem.name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">手机号</p>
                          <p className="font-medium">{selectedItem.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">所在地区</p>
                          <p className="font-medium">{selectedItem.region}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-2">身份证照片</p>
                          <div className="grid grid-cols-2 gap-2">
                            <img src={selectedItem.idCardFront} alt="" className="rounded-lg w-full" />
                            <img src={selectedItem.idCardBack} alt="" className="rounded-lg w-full" />
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-2">牧场照片</p>
                          <div className="grid grid-cols-2 gap-2">
                            {selectedItem.pasturePhotos.map((photo: string, idx: number) => (
                              <img key={idx} src={photo} alt="" className="rounded-lg w-full" />
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">企业名称</p>
                          <p className="font-medium">{selectedItem.companyName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">联系人</p>
                          <p className="font-medium">{selectedItem.contact}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">联系电话</p>
                          <p className="font-medium">{selectedItem.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-1">企业类型</p>
                          <p className="font-medium">{selectedItem.businessType}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-2">营业执照</p>
                          <img src={selectedItem.businessLicense} alt="" className="rounded-lg w-full" />
                        </div>
                      </>
                    )}
                  </div>
                  <div className="p-4 border-t border-gray-100 flex gap-3">
                    <button
                      onClick={() => handleReject(selectedItem)}
                      className="flex-1 h-12 rounded-xl border-2 border-red-200 text-red-600 font-medium flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      拒绝
                    </button>
                    <button
                      onClick={() => handleApprove(selectedItem)}
                      className="flex-1 h-12 rounded-xl bg-[#4A7C59] text-white font-medium flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      通过
                    </button>
                  </div>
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
