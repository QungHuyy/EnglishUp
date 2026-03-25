import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, ArrowLeft, CheckCircle, Clock, BookOpen, Video, FileText, FileAudio, FileQuestion, MessageSquare, Edit3, RotateCcw, Lock } from 'lucide-react';
import { apiClient } from '../api/client';
import { Course, Module, ProgressStatus, LearningPolicy } from '@englishup/shared-types';

interface CourseDetailResponse {
  course: Course;
  modules: (Module & {
    lessons: {
      _id: string;
      title: string;
      type: string;
      orderIndex: number;
      completionPolicy: any;
      status?: ProgressStatus;
    }[];
  })[];
  enrollment?: {
    status: ProgressStatus;
    completionPercent: number;
    startedAt: string;
    lastLessonId?: string | null;
  } | null;
}

export const CourseLanding = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<CourseDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState('');
  const [selectedLessonForRetry, setSelectedLessonForRetry] = useState<any>(null);

  useEffect(() => {
    fetchCourseDetails();
  }, [slug]);

  const fetchCourseDetails = async () => {
    try {
      setIsLoading(true);
      const res = await apiClient.get<CourseDetailResponse>(`/user/courses/${slug}`);
      setData(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load course details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartCourse = async () => {
    if (!data?.course) return;
    try {
      setIsStarting(true);
      // Determine what to do. If already enrolled, just go to the first lesson 
      // or last resumed lesson.
      if (!data.enrollment) {
        await apiClient.post(`/user/courses/${data.course._id}/start`, {});
      }
      
      if (data.enrollment?.lastLessonId) {
        navigate(`/lessons/${data.enrollment.lastLessonId}`);
        return;
      }

      // Find the first lesson to navigate to
      const firstModule = data.modules[0];
      if (firstModule && firstModule.lessons.length > 0) {
        navigate(`/lessons/${firstModule.lessons[0]._id}`);
      } else {
        alert("This course has no lessons yet!");
      }

    } catch (err: any) {
      alert(err.message || 'Error starting course');
    } finally {
      setIsStarting(false);
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'VIDEO': return <Video className="w-4 h-4" />;
      case 'READING': return <FileText className="w-4 h-4" />;
      case 'QUIZ': return <FileQuestion className="w-4 h-4" />;
      case 'SPEAKING': return <MessageSquare className="w-4 h-4" />;
      case 'WRITING': return <Edit3 className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !data || !data.course) {
    return (
      <div className="text-center p-12">
        <h2 className="text-2xl font-bold text-red-400 mb-4">Oops!</h2>
        <p className="text-gray-400">{error || 'Course not found'}</p>
        <button onClick={() => navigate('/courses')} className="mt-6 btn btn-secondary">
          Back to Catalog
        </button>
      </div>
    );
  }

  const { course, modules, enrollment } = data;
  const isEnrolled = !!enrollment;
  const totalLessons = modules.reduce((acc: number, mod: any) => acc + mod.lessons.length, 0);

  let previousLessonCompleted = true;
  const processedModules = modules.map((mod: any) => {
    const isSequential = mod.learningPolicy === LearningPolicy.SEQUENTIAL;
    const processedLessons = mod.lessons.map((lesson: any) => {
      let isLocked = false;
      if (isSequential) {
        isLocked = !previousLessonCompleted;
      }
      
      if (lesson.status === ProgressStatus.COMPLETED) {
        previousLessonCompleted = true;
      } else {
        previousLessonCompleted = false;
      }
      return { ...lesson, isLocked };
    });
    return { ...mod, processedLessons };
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
      <button 
        onClick={() => navigate('/courses')} 
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Catalog
      </button>

      {/* Hero Header */}
      <div className="bg-panel border border-border-color rounded-2xl overflow-hidden shadow-lg relative">
        <div className="h-64 md:h-80 relative bg-gray-900">
          {course.thumbnailUrl && (
            <img 
              src={course.thumbnailUrl.startsWith('http') ? course.thumbnailUrl : `${import.meta.env.VITE_API_URL}${course.thumbnailUrl}`} 
              alt={course.title}
              className="w-full h-full object-cover opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/80 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="flex gap-2 mb-4">
              {course.skillTags?.map((tag: string) => (
                <span key={tag} className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
                  {tag}
                </span>
              ))}
              <span className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-accent/20 text-accent border border-accent/30">
                {course.level}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{course.title}</h1>
            <p className="text-lg text-gray-300 max-w-2xl">{course.description}</p>
          </div>
        </div>

        <div className="p-8 border-t border-border-color bg-panel flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span>{modules.length} Modules</span>
            </div>
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5 text-accent" />
              <span>{totalLessons} Lessons</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-warning" />
              <span className="capitalize">{course.learningPolicy} pace</span>
            </div>
          </div>

          <button 
            onClick={handleStartCourse}
            disabled={isStarting || totalLessons === 0}
            className="btn btn-primary btn-lg w-full md:w-auto shrink-0 shadow-glow"
          >
            {isStarting ? (
               <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : isEnrolled ? (
              <>
                <Play className="w-5 h-5 fill-current" />
                Continue Learning
              </>
            ) : (
              <>
                Start Course Now
              </>
            )}
          </button>
        </div>
      </div>

      {isEnrolled && (
        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 justify-between animate-fade-in shadow-glow">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Your Progress</h3>
            <p className="text-primary-light">You are currently at {enrollment.completionPercent}% completion.</p>
          </div>
          <div className="w-full md:w-1/3">
             <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 relative"
                  style={{ width: `${enrollment.completionPercent}%` }}
                >
                  <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20 animate-pulse"></div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Journey Map / Curriculum */}
      <div>
        <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent transform -rotate-1">Hành Trình Học Tập</h2>
        <div className="space-y-16">
          {processedModules.map((mod: any, index: number) => {
            const isSequential = mod.learningPolicy === LearningPolicy.SEQUENTIAL;
            
            return (
            <div key={mod._id} className="relative bg-panel border-2 border-border-color rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent"></div>
              
              <div className="text-center mb-12">
                 <div className="inline-block bg-gray-900 border-2 border-primary/30 rounded-2xl px-6 py-3 mb-4 shadow-glow">
                    <h3 className="text-2xl font-bold text-white">
                      <span className="text-primary mr-2">Chặng {index + 1}:</span>
                      {mod.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1 max-w-md mx-auto">{mod.description}</p>
                 </div>
                 <div className="flex items-center justify-center gap-2 mt-2">
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${isSequential ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'}`}>
                      {isSequential ? 'Học Tuần tự (Sequential)' : 'Học Tự do (Free)'}
                    </span>
                 </div>
              </div>
              
              <div className="relative flex flex-col items-center py-4">
                {/* Visual Path Connecting Nodes */}
                <div className="absolute top-10 bottom-10 w-4 bg-gray-800 rounded-full left-1/2 -translate-x-1/2 z-0 border-x-2 border-gray-900 shadow-inner"></div>
                
                {mod.processedLessons.map((lesson: any, lIndex: number) => {
                  const isLocked = lesson.isLocked;
                  const isCompleted = isEnrolled && lesson.status === ProgressStatus.COMPLETED;
                  const isCurrent = isEnrolled && !isLocked && lesson.status !== ProgressStatus.COMPLETED && 
                                   (lIndex === 0 || mod.processedLessons[lIndex-1]?.status === ProgressStatus.COMPLETED);
                  
                  // ZigZag Offset classes
                  const cycle = lIndex % 8;
                  const getOffsetClass = () => {
                     if (window.innerWidth < 768) return 'translate-x-0'; // straight line on mobile
                     switch (cycle) {
                        case 0: return 'translate-x-0';
                        case 1: return 'translate-x-20';
                        case 2: return 'translate-x-32';
                        case 3: return 'translate-x-20';
                        case 4: return 'translate-x-0';
                        case 5: return '-translate-x-20';
                        case 6: return '-translate-x-32';
                        case 7: return '-translate-x-20';
                        default: return 'translate-x-0';
                     }
                  };

                  return (
                  <div 
                    key={lesson._id} 
                    className={`relative z-10 w-full flex justify-center mb-8 ${getOffsetClass()} transition-transform duration-500`}
                  >
                    <div 
                       onClick={() => {
                          if (isLocked) {
                             alert("Bài học này đang bị khoá. Hãy hoàn thành các bài học trước đó!");
                             return;
                          }
                          if (!isEnrolled) {
                             alert("Hãy nhấn Start Course để bắt đầu học!");
                             return;
                          }
                          if (isEnrolled && lesson.status === ProgressStatus.COMPLETED) {
                             setSelectedLessonForRetry(lesson);
                          } else {
                             navigate(`/lessons/${lesson._id}`);
                          }
                       }}
                       className={`relative group flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${isLocked ? 'opacity-60 cursor-not-allowed scale-95' : 'hover:scale-110'}`}
                    >
                       {/* Node Button */}
                       <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full border-4 flex items-center justify-center shadow-xl z-20 transition-all ${
                          isCompleted ? 'bg-accent border-accent-light shadow-[0_0_20px_rgba(16,185,129,0.5)]' : 
                          isCurrent ? 'bg-primary border-white animate-pulse shadow-[0_0_25px_rgba(59,130,246,0.6)]' :
                          isLocked ? 'bg-gray-800 border-gray-700' :
                          'bg-panel border-primary text-primary hover:bg-primary/20'
                       }`}>
                          {isCompleted ? (
                             <CheckCircle className="w-10 h-10 text-white" />
                          ) : isCurrent ? (
                             <Play className="w-10 h-10 text-white fill-current ml-1" />
                          ) : isLocked ? (
                             <Lock className="w-8 h-8 text-gray-500" />
                          ) : (
                             <div className="w-10 h-10">{getLessonIcon(lesson.type)}</div>
                          )}
                       </div>
                       
                       {/* Floating Label */}
                       <div className={`absolute top-full mt-3 px-4 py-2 rounded-xl backdrop-blur-sm shadow-lg border whitespace-nowrap min-w-[150px] text-center z-30 transition-all opacity-100 ${
                          isCurrent ? 'bg-primary border-primary-light text-white font-bold scale-110' :
                          isCompleted ? 'bg-gray-900 border-accent/30 text-gray-300 group-hover:bg-accent/20 group-hover:text-white' :
                          isLocked ? 'bg-black/50 border-gray-800 text-gray-600' :
                          'bg-gray-900 border-primary/30 font-semibold text-white group-hover:bg-primary group-hover:border-primary group-hover:text-white'
                       }`}>
                          {lesson.title}
                       </div>
                    </div>
                  </div>
                );
              })}
                {mod.processedLessons.length === 0 && (
                  <div className="p-6 text-center text-gray-500 text-sm bg-gray-900 rounded-xl relative z-10 w-full max-w-sm">
                    Chưa có bài học nào trong chặng này.
                  </div>
                )}
              </div>
            </div>
            );
          })}

          {processedModules.length === 0 && (
            <div className="text-center p-12 bg-panel border-4 border-dashed border-gray-800 rounded-[3rem] text-gray-400">
               <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-20" />
               Hệ thống bài học đang được xây dựng. Vui lòng quay lại sau!
            </div>
          )}
        </div>
      </div>

      {/* Restart Lesson Modal */}
      {selectedLessonForRetry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-panel border border-border-color rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6 transform scale-100 transition-transform">
            <div className="w-16 h-16 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-4 ring-4 ring-accent/10">
              <RotateCcw className="w-8 h-8" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-3">Học lại bài học?</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Bạn đã hoàn thành bài <span className="text-white font-semibold">"{selectedLessonForRetry.title}"</span> trước đó. 
                Bạn có chắc chắn muốn làm lại không? (Hệ thống sẽ chỉ hiển thị lại những câu bạn từng làm sai để luyện tập thêm).
              </p>
            </div>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setSelectedLessonForRetry(null)}
                className="btn btn-secondary flex-1 font-semibold"
              >
                Hủy
              </button>
              <button 
                onClick={() => navigate(`/lessons/${selectedLessonForRetry._id}`)}
                className="btn btn-primary flex-1 shadow-glow bg-accent hover:bg-accent-light font-semibold"
              >
                Làm lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
