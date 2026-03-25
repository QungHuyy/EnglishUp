import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Play, CheckCircle, Clock, RotateCcw } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import { ProgressStatus } from '@englishup/shared-types';
import { DailyQuests } from '../components/DailyQuests';

export const UserDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setIsLoading(true);
      const res = await apiClient.get<any[]>('/user/courses/enrollments/my-progress');
      setEnrollments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const activeCourses = enrollments.filter(e => e.completionPercent !== 100).length;
  const completedCoursesCount = enrollments.filter(e => e.completionPercent === 100).length;

  const inProgressCourses = enrollments.filter(e => e.completionPercent !== 100);
  const completedCoursesList = enrollments.filter(e => e.completionPercent === 100);

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="bg-gradient-to-r from-primary/20 to-accent/10 border border-primary/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Welcome back, <span className="text-primary-light">{user?.fullName?.split(' ')[0] || 'Learner'}</span>! 👋
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-8">
            Ready to continue your English journey? You're making great progress.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/courses" className="btn btn-primary shadow-glow">
              <BookOpen className="w-5 h-5" />
              Browse Courses
            </Link>
            <Link to="/store" className="btn bg-gray-900 border border-gray-700 text-white hover:border-amber-500 hover:text-amber-500 transition-colors shadow-glow">
              🛒 Tới Cửa Hàng
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-panel border border-border-color rounded-2xl p-6 hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">- hrs</div>
              <div className="text-sm text-gray-400">Time Learned</div>
            </div>
          </div>
        </div>
        <div className="bg-panel border border-border-color rounded-2xl p-6 hover:border-accent/50 transition-colors">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{completedCoursesCount}</div>
              <div className="text-sm text-gray-400">Courses Completed</div>
            </div>
          </div>
        </div>
        <div className="bg-panel border border-border-color rounded-2xl p-6 hover:border-warning/50 transition-colors">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-warning/20 flex items-center justify-center text-warning">
              <Play className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{activeCourses}</div>
              <div className="text-sm text-gray-400">Active Courses</div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        <DailyQuests />
        
        {/* Continue Learning Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Continue Learning</h2>
          {inProgressCourses.length === 0 ? (
            <div className="bg-panel border border-border-color rounded-2xl p-12 text-center text-gray-400 animate-fade-in shadow-sm">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>You don't have any courses in progress.</p>
              <Link to="/courses" className="inline-block mt-4 text-primary hover:underline font-medium">
                Explore the catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {inProgressCourses.map((enrollment) => (
                <div key={enrollment._id} className="bg-panel border border-border-color rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 justify-between transition-colors hover:border-gray-700 shadow-sm hover:shadow-md">
                  <div className="flex items-center gap-6 w-full md:w-1/2">
                    <div className="w-24 h-24 bg-gray-900 rounded-xl overflow-hidden shrink-0 shadow-inner">
                      {enrollment.course?.thumbnailUrl ? (
                        <img 
                          src={enrollment.course.thumbnailUrl.startsWith('http') ? enrollment.course.thumbnailUrl : `${import.meta.env.VITE_API_URL}${enrollment.course.thumbnailUrl}`} 
                          alt={enrollment.course.title}
                          className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <BookOpen className="w-8 h-8 opacity-30" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{enrollment.course?.title || 'Unknown Course'}</h3>
                      <div className="flex gap-2">
                         <span className="text-xs uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                           {enrollment.course?.level || 'ALL'}
                         </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-primary-light font-bold">{enrollment.completionPercent || 0}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden shadow-inner flex">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
                        style={{ width: `${enrollment.completionPercent || 0}%` }}
                      ></div>
                    </div>
                  </div>

                  <Link 
                    to={enrollment.lastLessonId ? `/lessons/${enrollment.lastLessonId}` : `/courses/${enrollment.course?.slug}`}
                    className="btn btn-primary shrink-0 w-full md:w-auto shadow-glow font-semibold"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Continue
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Courses Section */}
        {completedCoursesList.length > 0 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <CheckCircle className="text-accent w-6 h-6" />
              Completed Courses
            </h2>
            <div className="space-y-4">
              {completedCoursesList.map((enrollment) => (
                <div key={enrollment._id} className="bg-gradient-to-r from-panel to-accent/5 border border-accent/20 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 justify-between transition-colors shadow-sm opacity-90 hover:opacity-100">
                  <div className="flex items-center gap-6 w-full md:w-1/2">
                    <div className="w-20 h-20 bg-gray-900 rounded-xl overflow-hidden shrink-0 opacity-80 mix-blend-luminosity">
                      {enrollment.course?.thumbnailUrl ? (
                        <img 
                          src={enrollment.course.thumbnailUrl.startsWith('http') ? enrollment.course.thumbnailUrl : `${import.meta.env.VITE_API_URL}${enrollment.course.thumbnailUrl}`} 
                          alt={enrollment.course.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <CheckCircle className="w-8 h-8 opacity-30" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-300 mb-1 line-clamp-1">{enrollment.course?.title || 'Unknown Course'}</h3>
                      <div className="flex items-center gap-2 mt-2">
                         <span className="text-xs font-bold px-2 py-0.5 rounded bg-accent/20 text-accent">
                           100% COMPLETED
                         </span>
                      </div>
                    </div>
                  </div>

                  <Link 
                    to={`/courses/${enrollment.course?.slug}`}
                    className="btn btn-secondary shrink-0 w-full md:w-auto"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Thử thách lại
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
