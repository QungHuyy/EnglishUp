import { useState, useEffect } from 'react';
import { Trophy, Medal, Star, Flame } from 'lucide-react';
import { apiClient } from '../api/client';

export const Leaderboard = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setIsLoading(true);
        const res = await apiClient.get<any[]>('/user/profile/leaderboard?limit=10');
        if (res.success && res.data) {
          setUsers(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="max-w-3xl mx-auto pb-20 animate-fade-in">
       {/* Hero header */}
       <div className="text-center mb-12">
          <div className="w-20 h-20 bg-amber-500/20 text-amber-500 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(245,158,11,0.2)] rotate-3">
            <Trophy className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Bảng Xếp Hạng</h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            Vinh danh những học viên chăm chỉ nhất. Hoàn thành bài học và giữ chuỗi ngày học để leo top!
          </p>
       </div>
       
       <div className="bg-panel rounded-2xl border border-border-color overflow-hidden shadow-2xl relative">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500"></div>
         <div className="p-6 border-b border-border-color flex items-center justify-between bg-gray-900/50">
            <h2 className="text-xl font-bold flex items-center gap-2 text-white">
               <Medal className="text-amber-500 w-6 h-6" />
               Top 10 Học Viên Xuất Sắc
            </h2>
         </div>
         {isLoading ? (
           <div className="p-12 flex justify-center"><div className="animate-spin w-8 h-8 border-t-2 border-amber-500 rounded-full"></div></div>
         ) : users.length === 0 ? (
           <div className="p-12 text-center text-gray-500 flex flex-col items-center">
              <Star className="w-12 h-12 mb-4 text-gray-700" />
              Chưa có dữ liệu xếp hạng. Bạn hãy là người đầu tiên!
           </div>
         ) : (
           <div className="divide-y divide-border-color">
             {users.map((user, index) => (
                <div key={user._id} className="p-4 px-6 flex items-center gap-4 hover:bg-gray-800/80 transition-all transform hover:scale-[1.01] hover:shadow-lg cursor-default group">
                   <div className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold text-lg ${
                      index === 0 ? 'bg-gradient-to-br from-yellow-300 to-amber-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.5)]' :
                      index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white shadow-[0_0_10px_rgba(156,163,175,0.4)]' :
                      index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-800 text-white shadow-[0_0_10px_rgba(194,65,12,0.4)]' :
                      'bg-gray-800 text-gray-400 border border-gray-700'
                   }`}>
                      {index + 1}
                   </div>
                   <div className={`w-14 h-14 rounded-full overflow-hidden border-2 flex items-center justify-center shadow-lg ${
                      index === 0 ? 'border-amber-500' :
                      index === 1 ? 'border-gray-400' :
                      index === 2 ? 'border-orange-600' :
                      'border-gray-800 bg-gray-900 group-hover:border-primary/50 transition-colors'
                   }`}>
                      {user.avatarUrl ? (
                        <img src={user.avatarUrl.startsWith('http') ? user.avatarUrl : `${import.meta.env.VITE_API_URL}${user.avatarUrl}`} alt={user.fullName} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xl">
                           {user.fullName.charAt(0).toUpperCase()}
                        </div>
                      )}
                   </div>
                   <div className="flex-1">
                      <h3 className={`font-bold text-lg ${index < 3 ? 'text-white' : 'text-gray-300 group-hover:text-white transition-colors'}`}>{user.fullName}</h3>
                      <div className="flex gap-4 text-sm font-semibold mt-1">
                         <span className="flex items-center gap-1.5 text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                           <Star className="w-4 h-4" />
                           {user.exp || 0} EXP
                         </span>
                         <span className="flex items-center gap-1.5 text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20">
                           <Flame className="w-4 h-4" />
                           {user.currentStreak || 0} Chuỗi
                         </span>
                      </div>
                   </div>
                </div>
             ))}
           </div>
         )}
       </div>
    </div>
  );
};
