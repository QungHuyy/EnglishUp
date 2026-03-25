import { useState, useEffect } from 'react';
import { Target, CheckCircle, Gift, Sparkles, Coins } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../contexts/AuthContext';

interface Quest {
  id: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  isCompleted: boolean;
  hasClaimedReward: boolean;
  rewardCoins: number;
  rewardExp: number;
}

interface QuestData {
  userId: string;
  dateString: string;
  quests: Quest[];
  hasClaimedMysteryBox: boolean;
}

export const DailyQuests = () => {
  const { user } = useAuth();
  const [data, setData] = useState<QuestData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [claimingId, setClaimingId] = useState<string | null>(null);

  useEffect(() => {
    fetchQuests();
  }, []);

  const fetchQuests = async () => {
    try {
      setIsLoading(true);
      const res = await apiClient.get<QuestData>('/user/quests');
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch quests:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClaim = async (questId: string) => {
    try {
      setClaimingId(questId);
      const res = await apiClient.post(`/user/quests/${questId}/claim`, {});
      if (res.success) {
        if (data) {
          setData({
            ...data,
            quests: data.quests.map(q => q.id === questId ? { ...q, hasClaimedReward: true } : q)
          });
        }
        // Optimistically reload the entire window to refresh the navbar EXP/Coins (simple approach for now)
        window.location.reload(); 
      }
    } catch (err: any) {
      alert(err.message || 'Failed to claim reward');
    } finally {
      setClaimingId(null);
    }
  };

  const handleClaimMysteryBox = async () => {
    try {
      setClaimingId('mystery-box');
      const res = await apiClient.post<any>(`/user/quests/mystery-box/claim`, {});
      if (res.success) {
         alert(`Chúc mừng! Bạn mở được rương bí ẩn và nhận được khoản tiền thưởng khủng: ${res.data.bonusExp} EXP và ${res.data.bonusCoins} Coins!`);
         if (data) {
           setData({ ...data, hasClaimedMysteryBox: true });
         }
         window.location.reload();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to claim mystery box');
    } finally {
      setClaimingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-panel border border-border-color rounded-2xl p-6 h-48 flex items-center justify-center">
        <div className="animate-spin w-6 h-6 border-t-2 border-primary rounded-full"></div>
      </div>
    );
  }

  if (!data) return null;

  const allCompleted = data.quests.every(q => q.isCompleted);
  const { quests, hasClaimedMysteryBox } = data;

  return (
    <div className="bg-gradient-to-br from-panel to-gray-900 border border-primary/20 rounded-2xl p-6 shadow-glow mb-12">
      <div className="flex items-center justify-between mb-6 border-b border-gray-800 pb-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <Target className="text-primary w-6 h-6" />
            Nhiệm Vụ Hằng Ngày
          </h2>
          <p className="text-sm text-gray-400 mt-1">Hoàn thành nhiệm vụ để nhận phần thưởng hấp dẫn</p>
        </div>
        <div className={`p-3 rounded-xl flex flex-col items-center justify-center transition-all ${
           allCompleted && !hasClaimedMysteryBox ? 'bg-amber-500/20 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)] animate-pulse cursor-pointer' :
           allCompleted && hasClaimedMysteryBox ? 'bg-gray-800/50 text-gray-500 cursor-not-allowed opacity-50' :
           'bg-gray-800 text-gray-400 cursor-not-allowed'
        }`}
        onClick={() => {
           if (allCompleted && !hasClaimedMysteryBox && claimingId !== 'mystery-box') handleClaimMysteryBox();
        }}
        >
          <Gift className="w-8 h-8 mb-1" />
          <span className="text-[10px] uppercase font-bold tracking-wider text-center leading-tight">
            Hộp quà<br/>Bí ẩn
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {quests.map(quest => (
          <div key={quest.id} className="bg-black/20 border border-gray-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors hover:border-gray-700">
            <div className="flex-1 w-full">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-white">{quest.title}</h3>
                {quest.isCompleted && !quest.hasClaimedReward && <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>}
              </div>
              <p className="text-sm text-gray-400 mb-2">{quest.description}</p>
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${quest.isCompleted ? 'bg-accent' : 'bg-primary'}`}
                    style={{ width: `${Math.min(100, (quest.progress / quest.target) * 100)}%` }}
                  ></div>
                </div>
                <span className="text-xs font-medium text-gray-500 w-10 text-right">
                  {quest.progress}/{quest.target}
                </span>
              </div>
            </div>
            <div className="shrink-0 flex items-center md:flex-col gap-2 md:gap-1 w-full md:w-auto mt-2 md:mt-0">
               {quest.isCompleted ? (
                  quest.hasClaimedReward ? (
                     <div className="flex items-center gap-1.5 text-gray-500 bg-gray-800 px-4 py-1.5 rounded-lg w-full justify-center md:w-32">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Đã nhận</span>
                     </div>
                  ) : (
                     <button 
                       onClick={() => handleClaim(quest.id)}
                       disabled={claimingId === quest.id}
                       className="btn btn-primary bg-accent hover:bg-accent-light px-4 py-1.5 rounded-lg w-full justify-center md:w-32 text-xs uppercase tracking-wider font-bold shadow-glow"
                     >
                       {claimingId === quest.id ? 'Đang nhận...' : 'Nhận thưởng'}
                     </button>
                  )
               ) : (
                  <div className="flex flex-col items-center justify-center gap-1 bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-lg w-full md:w-32">
                     <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Phần thưởng</div>
                     <div className="flex items-center gap-3">
                        {quest.rewardExp > 0 && <span className="text-xs font-bold text-primary flex items-center gap-1"><Sparkles className="w-3 h-3"/> +{quest.rewardExp}</span>}
                        {quest.rewardCoins > 0 && <span className="text-xs font-bold text-amber-500 flex items-center gap-1"><Coins className="w-3 h-3"/> +{quest.rewardCoins}</span>}
                     </div>
                  </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
