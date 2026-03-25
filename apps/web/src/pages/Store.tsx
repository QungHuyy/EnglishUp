import { useState, useEffect } from 'react';
import { ShoppingBag, Coins, CheckCircle, Lock } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../contexts/AuthContext';

interface StoreItem {
  id: string;
  type: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  isUnlocked: boolean;
}

interface StoreData {
  coins: number;
  items: StoreItem[];
}

export const Store = () => {
  const { user } = useAuth();
  const [data, setData] = useState<StoreData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);

  useEffect(() => {
    fetchStore();
  }, []);

  const fetchStore = async () => {
    try {
      setIsLoading(true);
      const res = await apiClient.get<StoreData>('/user/store');
      setData(res.data);
    } catch (error) {
      console.error('Failed to fetch store data', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async (item: StoreItem) => {
    if (!data) return;
    if (data.coins < item.price) {
      alert("Bạn không đủ số dư Coins để mua vật phẩm này!");
      return;
    }
    
    if (!window.confirm(`Bạn muốn mua "${item.title}" với giá ${item.price} Coins?`)) return;

    try {
      setPurchasingId(item.id);
      const res = await apiClient.post<any>(`/user/store/${item.id}/purchase`, {});
      if (res.success) {
        alert("Mua thành công! Vật phẩm đã được thêm vào tài khoản của bạn.");
        if (data) {
           setData({
              coins: res.data.newCoinBalance,
              items: data.items.map(i => i.id === item.id ? { ...i, isUnlocked: true } : i)
           });
        }
        window.location.reload(); // Quick way to sync navbar balance
      }
    } catch (err: any) {
      alert(err.message || 'Lỗi khi mua vật phẩm');
    } finally {
      setPurchasingId(null);
    }
  };

  if (isLoading) {
    return <div className="p-12 text-center"><div className="animate-spin w-8 h-8 mx-auto border-t-2 border-primary rounded-full"></div></div>;
  }

  if (!data) return null;

  return (
    <div className="max-w-5xl mx-auto pb-20 animate-fade-in">
       <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6 bg-gradient-to-r from-gray-900 to-panel p-8 rounded-3xl border border-gray-800 shadow-xl">
          <div>
             <h1 className="text-3xl font-bold flex items-center gap-3">
               <ShoppingBag className="w-8 h-8 text-primary" />
               Cửa Hàng Thử Thách
             </h1>
             <p className="text-gray-400 mt-2 max-w-lg">Sử dụng Coins bạn kiếm được từ bài tập để mua các kịch bản Roleplay nâng cao. Càng nhiều thử thách, kỹ năng càng tăng lên!</p>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/20 px-6 py-4 rounded-2xl flex items-center gap-3 shadow-glow shrink-0">
             <div className="bg-amber-500/20 p-2 rounded-full">
               <Coins className="text-amber-500 w-6 h-6" />
             </div>
             <div>
                <div className="text-xs text-amber-500 uppercase tracking-wider font-bold">Số dư hiện tại</div>
                <div className="text-3xl font-bold text-white tracking-tight">{data.coins} <span className="text-lg font-medium text-gray-400">Coins</span></div>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map(item => (
             <div key={item.id} className={`bg-panel border rounded-2xl overflow-hidden transition-all duration-300 ${item.isUnlocked ? 'border-primary/50 shadow-[0_0_20px_rgba(59,130,246,0.15)] transform hover:-translate-y-1' : 'border-gray-800 hover:border-gray-600 hover:shadow-xl transform hover:-translate-y-1'}`}>
                <div className="h-44 bg-gray-900 relative">
                   <img src={item.imageUrl} alt={item.title} className={`w-full h-full object-cover transition-all ${!item.isUnlocked && 'grayscale opacity-60 object-top'}`} />
                   <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-xs font-bold uppercase tracking-wider text-white">
                      {item.type}
                   </div>
                   {item.isUnlocked && (
                      <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex items-center justify-center">
                         <div className="bg-primary text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl border border-white/20">
                            <CheckCircle className="w-5 h-5" />
                            Đã Sở Hữu
                         </div>
                      </div>
                   )}
                </div>
                <div className="p-6">
                   <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{item.title}</h3>
                   <p className="text-sm text-gray-400 line-clamp-3 mb-6 h-14 leading-relaxed">{item.description}</p>
                   
                   {item.isUnlocked ? (
                      <button className="btn btn-secondary w-full cursor-default opacity-50 font-bold border-gray-700" disabled>
                         Vào học ngay
                      </button>
                   ) : (
                      <button 
                        onClick={() => handlePurchase(item)}
                        disabled={purchasingId === item.id || data.coins < item.price}
                        className={`btn w-full flex items-center justify-center gap-2 font-bold transition-all ${data.coins >= item.price ? 'bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'}`}
                      >
                         <Lock className="w-4 h-4" />
                         Mở khóa ngay - {item.price} <Coins className="w-4 h-4 ml-[-4px]" />
                      </button>
                   )}
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};
