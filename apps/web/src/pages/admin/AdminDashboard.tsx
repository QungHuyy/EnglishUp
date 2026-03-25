import { Users, BookOpen, Layers, Award } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const AdminDashboard = () => {
  const { user } = useAuth();
  
  const stats = [
    { title: 'Total Users', value: '1,248', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Active Courses', value: '12', icon: BookOpen, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'Total Lessons', value: '156', icon: Layers, color: 'text-accent', bg: 'bg-accent/10' },
    { title: 'Quizzes Taken', value: '8,421', icon: Award, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.fullName?.split(' ')[0]} 👋</h1>
        <p className="text-gray-400">Here is what's happening on EnglishUp today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="card p-6 flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                <Icon className={stat.color} size={24} />
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
          <div className="text-gray-400 text-sm pt-4 border-t border-gray-800 flex flex-col gap-4">
            <p>Admin features are in development. Real data will be connected shortly.</p>
            <div className="animate-pulse flex space-x-4">
              <div className="rounded-full bg-gray-800 h-10 w-10"></div>
              <div className="flex-1 space-y-4 py-1">
                <div className="h-2 bg-gray-800 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-2 bg-gray-800 rounded"></div>
                  <div className="h-2 bg-gray-800 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card p-6 border-primary/20 shadow-glow-sm">
          <h3 className="text-xl font-bold text-primary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="btn-secondary h-24 flex flex-col items-center justify-center gap-2 border border-gray-700 hover:border-primary/50 text-gray-300 hover:text-white transition-all">
              <BookOpen size={24} className="text-gray-400 mb-1" />
              <span>New Course</span>
            </button>
            <button className="btn-secondary h-24 flex flex-col items-center justify-center gap-2 border border-gray-700 hover:border-primary/50 text-gray-300 hover:text-white transition-all">
              <Users size={24} className="text-gray-400 mb-1" />
              <span>Invite User</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
