import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, MapPin, Calendar, Truck } from 'lucide-react';
import { Header, Card, Badge, EmptyState } from '../../components/common';
import { useAppStore } from '../../store';
import { Transaction } from '../../types';

export const HerderTransaction: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, transactions, updateTransactionStatus } = useAppStore();
  
  const myTransactions = transactions.filter(t => t.sellerId === currentUser?.id);
  
  const activeTransactions = myTransactions.filter(t => 
    ['pending_payment', 'paid'].includes(t.status)
  );
  const completedTransactions = myTransactions.filter(t => 
    t.status === 'completed'
  );

  const getStatusInfo = (status: Transaction['status']) => {
    const info: Record<Transaction['status'], { label: string; variant: 'warning' | 'info' | 'success' | 'danger' | 'default'; desc: string }> = {
      pending_payment: { label: '待付款', variant: 'warning', desc: '等待采购方付款' },
      paid: { label: '待交割', variant: 'info', desc: '已付款，等待线下交割' },
      completed: { label: '已完成', variant: 'success', desc: '交易已完成' },
      cancelled: { label: '已取消', variant: 'danger', desc: '交易已取消' },
      disputed: { label: '有纠纷', variant: 'danger', desc: '交易存在争议' },
    };
    return info[status];
  };

  const handleConfirmDelivery = (transaction: Transaction) => {
    if (confirm('确认已现场交割完成了吗？')) {
      updateTransactionStatus(transaction.id, 'completed');
      alert('交割确认成功！货款已到账。');
    }
  };

  const TransactionCard: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
    const statusInfo = getStatusInfo(transaction.status);
    const livestockItem = transaction.livestock;

    return (
      <Card className="p-4 mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-sm text-gray-500">订单号</p>
            <p className="font-medium text-gray-800">{transaction.id.slice(0, 8).toUpperCase()}</p>
          </div>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>

        {livestockItem && (
          <div className="flex gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
            <img
              src={livestockItem.images[0]}
              alt={livestockItem.breed}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <p className="font-medium text-gray-800">{livestockItem.breed}</p>
              <p className="text-sm text-gray-500 mt-0.5">
                {transaction.quantity}头 · 均重{livestockItem.weightAvg}kg
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div>
            <p className="text-gray-400">采购方</p>
            <p className="font-medium text-gray-700">{transaction.buyerCompany}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400">成交金额</p>
            <p className="text-xl font-bold text-[#8B6914]">
              ¥{transaction.finalPrice.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>{transaction.deliveryProvince} {transaction.deliveryCity}</span>
          </div>
          {transaction.deliveryTime && (
            <div className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>交割时间：{new Date(transaction.deliveryTime).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {transaction.status === 'paid' && (
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              onClick={() => alert('正在联系采购方...')}
              className="flex-1 h-12 rounded-xl border-2 border-gray-200 text-gray-600 font-medium"
            >
              联系采购方
            </button>
            <button
              onClick={() => handleConfirmDelivery(transaction)}
              className="flex-1 h-12 rounded-xl bg-[#4A7C59] text-white font-medium flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              确认交割
            </button>
          </div>
        )}

        {transaction.status === 'pending_payment' && (
          <div className="pt-4 border-t border-gray-100">
            <div className="bg-yellow-50 text-yellow-700 p-3 rounded-xl text-sm text-center">
              请等待采购方完成付款
            </div>
          </div>
        )}

        {transaction.status === 'completed' && (
          <div className="pt-4 border-t border-gray-100">
            <div className="bg-green-50 text-green-700 p-3 rounded-xl text-sm text-center flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              交易已完成，货款已到账
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      <Header 
        title="我的交易" 
        showBack 
        onBack={() => navigate('/herder/home')}
      />
      
      <div className="max-w-lg mx-auto px-4 py-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="p-4">
            <p className="text-sm text-gray-500">进行中</p>
            <p className="text-2xl font-bold text-[#5B9BD5] mt-1">{activeTransactions.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-500">已完成</p>
            <p className="text-2xl font-bold text-[#52c41a] mt-1">{completedTransactions.length}</p>
          </Card>
        </div>

        {/* 进行中的交易 */}
        {activeTransactions.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#5B9BD5] rounded-full animate-pulse" />
              进行中的交易 ({activeTransactions.length})
            </h3>
            {activeTransactions.map(transaction => (
              <TransactionCard key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}

        {/* 已完成的交易 */}
        {completedTransactions.length > 0 && (
          <div>
            <h3 className="font-bold text-gray-800 mb-3">已完成 ({completedTransactions.length})</h3>
            {completedTransactions.map(transaction => (
              <TransactionCard key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}

        {/* 空状态 */}
        {myTransactions.length === 0 && (
          <EmptyState
            icon="📋"
            title="暂无交易记录"
            description="发布牛羊并接受报价后，交易将在这里显示"
          />
        )}
      </div>
    </div>
  );
};
