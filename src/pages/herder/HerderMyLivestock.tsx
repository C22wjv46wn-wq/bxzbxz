import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, Eye } from 'lucide-react';
import { Header, Card, Badge, EmptyState } from '../../components/common';
import { useAppStore } from '../../store';

export const HerderMyLivestock: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, livestock } = useAppStore();
  
  const myLivestock = livestock.filter(l => l.userId === currentUser?.id);
  const onSale = myLivestock.filter(l => l.status === 'on_sale');
  const sold = myLivestock.filter(l => l.status === 'sold');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cattle': return '🐄';
      case 'sheep': return '🐑';
      case 'goat': return '🐐';
      default: return '🐄';
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-8">
      <Header title="我的发布" showBack onBack={() => navigate('/herder/home')} />
      
      <div className="max-w-lg mx-auto px-4 py-4">
        {/* 统计 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-gray-800">{myLivestock.length}</p>
            <p className="text-xs text-gray-500 mt-1">全部</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-[#52c41a]">{onSale.length}</p>
            <p className="text-xs text-gray-500 mt-1">在售</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-2xl font-bold text-[#8B6914]">{sold.length}</p>
            <p className="text-xs text-gray-500 mt-1">已售</p>
          </Card>
        </div>

        {/* 在售 */}
        {onSale.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">在售中 ({onSale.length})</h3>
            <div className="space-y-3">
              {onSale.map((item) => (
                <Card key={item.id} className="p-4 flex gap-4" onClick={() => navigate(`/herder/livestock/${item.id}`)}>
                  <img src={item.images[0]} alt={item.breed} className="w-24 h-24 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{getCategoryIcon(item.category)}</span>
                      <h4 className="font-bold text-gray-800">{item.breed}</h4>
                    </div>
                    <p className="text-sm text-gray-500">{item.quantity}头 · 均重{item.weightAvg}kg</p>
                    <p className="text-lg font-bold text-[#8B6914] mt-1">¥{item.priceExpected.toLocaleString()}/{item.priceUnit}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge variant="success">在售</Badge>
                    <button onClick={(e) => { e.stopPropagation(); alert('编辑功能开发中'); }} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 已售 */}
        {sold.length > 0 && (
          <div>
            <h3 className="font-bold text-gray-800 mb-3">已售出</h3>
            <div className="space-y-3">
              {sold.map((item) => (
                <Card key={item.id} className="p-4 flex gap-4 opacity-70">
                  <img src={item.images[0]} alt={item.breed} className="w-24 h-24 rounded-xl object-cover grayscale" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{getCategoryIcon(item.category)}</span>
                      <h4 className="font-bold text-gray-800">{item.breed}</h4>
                    </div>
                    <p className="text-sm text-gray-500">{item.quantity}头</p>
                  </div>
                  <Badge variant="default">已售</Badge>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 空状态 */}
        {myLivestock.length === 0 && (
          <EmptyState icon="📦" title="暂无发布" description="点击下方按钮发布您的牛羊" />
        )}

        {/* 发布按钮 */}
        <button
          onClick={() => navigate('/herder/release')}
          className="fixed bottom-24 right-4 w-14 h-14 bg-[#4A7C59] text-white rounded-full shadow-lg flex items-center justify-center text-3xl"
        >
          +
        </button>
      </div>
    </div>
  );
};
