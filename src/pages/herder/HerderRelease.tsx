import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, X, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { Header, Card, BigButton } from '../../components/common';
import { useAppStore } from '../../store';
import { Livestock, LivestockCategory } from '../../types';

export const HerderRelease: React.FC = () => {
  const navigate = useNavigate();
  const { addLivestock, currentUser } = useAppStore();
  
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<LivestockCategory | null>(null);
  const [formData, setFormData] = useState({
    breed: '',
    quantity: '',
    weightAvg: '',
    priceExpected: '',
    description: '',
    images: [] as string[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categoryOptions = [
    { value: 'cattle' as const, label: '牛', icon: '🐄', desc: '肉牛、奶牛等' },
    { value: 'sheep' as const, label: '羊', icon: '🐑', desc: '绵羊、山羊等' },
    { value: 'goat' as const, label: '山羊', icon: '🐐', desc: '绒山羊、肉山羊等' },
  ];

  const handleImageUpload = () => {
    const mockImages = [
      'https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=400',
      'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?w=400',
    ];
    if (formData.images.length < 6) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, mockImages[formData.images.length % 2]],
      }));
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    if (!category || !formData.breed || !formData.quantity || !formData.priceExpected) {
      alert('请填写完整信息');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      const newLivestock: Livestock = {
        id: `l${Date.now()}`,
        userId: currentUser?.id || 'h001',
        herderName: currentUser?.realName || '牧民',
        herderPhone: currentUser?.phone || '13800000000',
        herderRegion: '内蒙古 锡林郭勒盟',
        category,
        breed: formData.breed,
        quantity: parseInt(formData.quantity),
        weightAvg: parseFloat(formData.weightAvg) || 0,
        weightUnit: 'kg',
        priceExpected: parseFloat(formData.priceExpected),
        priceUnit: 'head',
        images: formData.images.length > 0 ? formData.images : ['https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=400'],
        description: formData.description,
        status: 'on_sale',
        createdAt: new Date().toISOString(),
      };
      
      addLivestock(newLivestock);
      setIsSubmitting(false);
      alert('发布成功！');
      navigate('/herder/home');
    }, 1000);
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <p className="text-gray-600 text-center mb-6">请选择要发布的牛羊品类</p>
      <div className="space-y-3">
        {categoryOptions.map((option) => (
          <Card
            key={option.value}
            className={`p-5 transition-all ${
              category === option.value
                ? 'ring-2 ring-[#4A7C59] bg-green-50'
                : 'hover:shadow-md'
            }`}
            onClick={() => setCategory(option.value)}
          >
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                category === option.value ? 'bg-[#4A7C59]' : 'bg-gray-100'
              }`}>
                <span className="text-4xl">{option.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800">{option.label}</h3>
                <p className="text-sm text-gray-500">{option.desc}</p>
              </div>
              {category === option.value && (
                <div className="w-8 h-8 rounded-full bg-[#4A7C59] flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
      <div className="pt-4">
        <BigButton onClick={() => setStep(2)} disabled={!category}>
          下一步
        </BigButton>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">品种名称</label>
        <input
          type="text"
          value={formData.breed}
          onChange={(e) => setFormData(prev => ({ ...prev, breed: e.target.value }))}
          placeholder="如：西门塔尔牛、乌珠穆沁羊"
          className="w-full h-14 px-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-lg transition-colors"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">数量（头/只）</label>
          <input
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
            placeholder="0"
            className="w-full h-14 px-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-lg transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">均重（kg）</label>
          <input
            type="number"
            value={formData.weightAvg}
            onChange={(e) => setFormData(prev => ({ ...prev, weightAvg: e.target.value }))}
            placeholder="0"
            className="w-full h-14 px-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-lg transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">期望单价（元/头）</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">¥</span>
          <input
            type="number"
            value={formData.priceExpected}
            onChange={(e) => setFormData(prev => ({ ...prev, priceExpected: e.target.value }))}
            placeholder="0"
            className="w-full h-14 pl-10 pr-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none text-lg transition-colors"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={() => setStep(1)}
          className="flex-1 h-14 rounded-xl border-2 border-gray-200 font-medium text-gray-600 active:bg-gray-50"
        >
          上一步
        </button>
        <button
          onClick={() => setStep(3)}
          disabled={!formData.breed || !formData.quantity || !formData.priceExpected}
          className="flex-1 h-14 rounded-xl bg-[#4A7C59] text-white font-medium disabled:opacity-50 active:bg-[#3d6649]"
        >
          下一步
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">实拍图片（最多6张）</label>
        <div className="grid grid-cols-3 gap-3">
          {formData.images.map((img, index) => (
            <div key={index} className="relative aspect-square rounded-xl overflow-hidden">
              <img src={img} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          ))}
          {formData.images.length < 6 && (
            <button
              onClick={handleImageUpload}
              className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-[#4A7C59] hover:text-[#4A7C59] transition-colors"
            >
              <Camera className="w-8 h-8 mb-1" />
              <span className="text-xs">添加图片</span>
            </button>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">补充说明（选填）</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="可描述牛羊的健康状况、饲养方式等..."
          rows={4}
          className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-[#4A7C59] focus:outline-none resize-none transition-colors"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={() => setStep(2)}
          className="flex-1 h-14 rounded-xl border-2 border-gray-200 font-medium text-gray-600 active:bg-gray-50"
        >
          上一步
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 h-14 rounded-xl bg-[#4A7C59] text-white font-medium disabled:opacity-50 active:bg-[#3d6649]"
        >
          {isSubmitting ? '发布中...' : '确认发布'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-8">
      <Header 
        title="发布牛羊" 
        showBack 
        onBack={() => navigate('/herder/home')}
      />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* 步骤指示器 */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                step >= s ? 'bg-[#4A7C59] text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-1 mx-2 rounded ${step > s ? 'bg-[#4A7C59]' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* 步骤标签 */}
        <div className="flex justify-between mb-6 text-sm">
          <span className={step >= 1 ? 'text-[#4A7C59] font-medium' : 'text-gray-400'}>选择品类</span>
          <span className={step >= 2 ? 'text-[#4A7C59] font-medium' : 'text-gray-400'}>填写信息</span>
          <span className={step >= 3 ? 'text-[#4A7C59] font-medium' : 'text-gray-400'}>上传图片</span>
        </div>

        {/* 步骤内容 */}
        <Card className="p-5">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </Card>

        {/* 底部提示 */}
        {step === 1 && (
          <p className="text-center text-sm text-gray-500 mt-6">
            平台零佣金、零入驻费，卖多少得多少
          </p>
        )}
      </div>
    </div>
  );
};
