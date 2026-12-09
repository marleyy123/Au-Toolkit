import { useState } from 'react';
import { TikTokLiveComment, TikTokLiveData, TikTokLiveProduct } from '../../../../../types';

export function useTikTokLiveForm(
  data: TikTokLiveData,
  onChange: (data: TikTokLiveData) => void
) {
  const [activeTab, setActiveTab] = useState<'host' | 'comments' | 'shop' | 'controls'>('host');
  const [activeActivityType, setActiveActivityType] = useState<'comment' | 'join' | 'like' | null>(null);

  const updateField = <K extends keyof TikTokLiveData>(field: K, value: TikTokLiveData[K]) => {
    onChange({ ...data, [field]: value });
  };

  const handleAddComment = (type: 'comment' | 'join' | 'like') => {
    const newId = 'tlc-' + Date.now();
    let newItem: TikTokLiveComment;

    if (type === 'join') {
      newItem = { id: newId, type: 'join', username: '', content: '' };
    } else if (type === 'like') {
      newItem = { id: newId, type: 'like', username: '', content: '' };
    } else {
      newItem = {
        id: newId,
        type: 'comment',
        username: '',
        content: '',
        avatar: '',
        levelBadge: '',
        levelColor: 'blue',
        subBadge: '',
      };
    }

    updateField('comments', [...(data.comments || []), newItem]);
  };

  const handleUpdateComment = (id: string, updates: Partial<TikTokLiveComment>) => {
    const updated = (data.comments || []).map((c) => (c.id === id ? { ...c, ...updates } : c));
    updateField('comments', updated);
  };

  const handleDeleteComment = (id: string) => {
    updateField('comments', (data.comments || []).filter((c) => c.id !== id));
  };

  const products: TikTokLiveProduct[] =
    data.products && data.products.length > 0
      ? data.products
      : [
          {
            id: 'prod-1',
            image: '',
            title: '',
            price: '',
            originalPrice: '',
            discount: '',
            subtitle: '',
            hotBadge: '',
            buttonText: '',
          },
        ];

  const activeProductId = data.activeProductId || products[0]?.id || 'prod-1';
  const activeProduct = products.find((p) => p.id === activeProductId) || products[0];

  const handleUpdateProduct = (id: string, updates: Partial<TikTokLiveProduct>) => {
    const updated = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    updateField('products', updated);
  };

  const handleAddProduct = () => {
    const newId = 'prod-' + Date.now();
    const newProduct: TikTokLiveProduct = {
      id: newId,
      image: '',
      title: '',
      price: '',
      originalPrice: '',
      discount: '',
      subtitle: '',
      hotBadge: '',
      buttonText: '',
    };
    const nextList = [...products, newProduct];
    onChange({
      ...data,
      products: nextList,
      activeProductId: newId,
      showProductCard: true,
      cartItemCount: String(nextList.length),
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (products.length <= 1) return;
    const nextList = products.filter((p) => p.id !== id);
    const nextActiveId = activeProductId === id ? nextList[0].id : activeProductId;
    onChange({
      ...data,
      products: nextList,
      activeProductId: nextActiveId,
      cartItemCount: String(nextList.length),
    });
  };

  return {
    activeTab,
    setActiveTab,
    activeActivityType,
    setActiveActivityType,
    updateField,
    handleAddComment,
    handleUpdateComment,
    handleDeleteComment,
    products,
    activeProductId,
    activeProduct,
    handleUpdateProduct,
    handleAddProduct,
    handleDeleteProduct,
  };
}
