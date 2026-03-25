import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Course, CourseStatus, LearningPolicy, PaginationMeta } from '@englishup/shared-types';
import { apiClient } from '../../api/client';
import { ArrowLeft, Edit2, Plus, GripVertical, Trash2 } from 'lucide-react';

// Simplistic placeholder interface since IModule is not available in frontend yet
interface Module {
  _id: string;
  courseId: string;
  title: string;
  orderIndex: number;
  learningPolicy?: LearningPolicy;
  status: CourseStatus;
}

export const AdminCourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        // 1. Fetch Course
        const courseRes = await apiClient.get<Course>(`/admin/courses/${id}`);
        if (courseRes.success) {
          setCourse(courseRes.data);
        }
        
        // 2. Fetch Modules
        const modRes = await apiClient.get<Module[]>(`/admin/modules?courseId=${id}`);
        if (modRes.success) {
          setModules(modRes.data || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    
    if (id) fetchData();
  }, [id]);

  const handleCreateModule = async () => {
    const title = window.prompt("Enter Module Title:");
    if (!title) return;

    try {
      const res = await apiClient.post<Module>('/admin/modules', {
        courseId: id,
        title,
        status: CourseStatus.DRAFT,
        learningPolicy: LearningPolicy.FREE
      });
      if (res.success) {
        setModules([...modules, res.data]);
      }
    } catch (err) {
      alert("Failed to create module");
    }
  };

  const handleDeleteModule = async (moduleId: string) => {
    if (!window.confirm("Delete this module and all its lessons?")) return;
    try {
      await apiClient.delete(`/admin/modules/${moduleId}`);
      setModules(modules.filter(m => m._id !== moduleId));
    } catch (err) {
      alert("Failed to delete module");
    }
  };

  const handleChangeModuleStatus = async (moduleId: string, newStatus: CourseStatus) => {
    try {
      await apiClient.patch(`/admin/modules/${moduleId}`, { status: newStatus });
      setModules(modules.map(m => m._id === moduleId ? { ...m, status: newStatus } : m));
    } catch (err) {
      console.error(err);
      alert("Failed to update module status");
    }
  };

  const handleChangeModulePolicy = async (moduleId: string, newPolicy: LearningPolicy) => {
    try {
      await apiClient.patch(`/admin/modules/${moduleId}`, { learningPolicy: newPolicy });
      setModules(modules.map(m => m._id === moduleId ? { ...m, learningPolicy: newPolicy } : m));
    } catch (err) {
      console.error(err);
      alert("Failed to update module learning policy");
    }
  };

  if (isLoading) {
    return <div className="p-12 text-center text-primary">Loading...</div>;
  }

  if (!course) {
    return <div className="p-12 text-center text-red-500">Course not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 pb-8 border-b border-gray-800">
        <div className="flex gap-4 items-start">
          <button 
            onClick={() => navigate('/admin/courses')}
            className="mt-1 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                {course.level}
              </span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                course.status === CourseStatus.PUBLISHED ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-500 border-amber-500/30'
              }`}>
                {course.status}
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
            <p className="text-gray-400 max-w-2xl">{course.shortDescription}</p>
          </div>
        </div>
        
        <Link to={`/admin/courses/${id}/edit`} className="btn-secondary flex items-center gap-2">
          <Edit2 size={16} /> Edit Details
        </Link>
      </div>

      {/* Modules List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Curriculum Modules 
            <span className="text-sm font-normal text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">{modules.length}</span>
          </h2>
          <button onClick={handleCreateModule} className="btn-primary py-2 px-4 flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Module
          </button>
        </div>

        <div className="space-y-4">
          {modules.length === 0 ? (
            <div className="card p-12 text-center border-dashed border-2 border-gray-800 bg-transparent">
              <h3 className="text-lg font-medium text-gray-300 mb-2">No modules yet</h3>
              <p className="text-gray-500 mb-6">Create the first module to start assembling lessons.</p>
              <button onClick={handleCreateModule} className="btn-primary mx-auto flex items-center gap-2">
                <Plus size={18} /> Create First Module
              </button>
            </div>
          ) : (
            modules.map((mod, index) => (
              <div key={mod._id} className="card p-0 border border-gray-800 overflow-hidden group">
                <div className="flex items-center bg-gray-900 px-4 py-4 gap-4 border-b border-gray-800/50">
                  <button className="cursor-grab text-gray-600 hover:text-gray-400 active:cursor-grabbing">
                    <GripVertical size={20} />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-sm font-bold text-gray-400 shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-white mb-1 group-hover:text-primary transition-colors">{mod.title}</h3>
                    <div className="text-xs text-gray-500 flex gap-4 items-center">
                      <span className="flex items-center gap-1">
                        Status: 
                        <select 
                          className="bg-transparent border-b border-gray-700 outline-none ml-1 cursor-pointer hover:border-gray-500 focus:border-primary text-gray-400"
                          value={mod.status}
                          onChange={(e) => handleChangeModuleStatus(mod._id, e.target.value as CourseStatus)}
                        >
                          <option value={CourseStatus.DRAFT}>DRAFT</option>
                          <option value={CourseStatus.PUBLISHED}>PUBLISHED</option>
                        </select>
                      </span>
                      <span className="flex items-center gap-1 ml-2">
                        Policy: 
                        <select 
                          className="bg-transparent border-b border-gray-700 outline-none ml-1 cursor-pointer hover:border-gray-500 focus:border-primary text-gray-400"
                          value={mod.learningPolicy || LearningPolicy.FREE}
                          onChange={(e) => handleChangeModulePolicy(mod._id, e.target.value as LearningPolicy)}
                        >
                          <option value={LearningPolicy.FREE}>FREE (Tự do)</option>
                          <option value={LearningPolicy.SEQUENTIAL}>SEQ (Tuần tự)</option>
                        </select>
                      </span>
                      <span className="ml-2">0 Lessons</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => navigate(`/admin/modules/${mod._id}/lessons?courseId=${mod.courseId}`)} 
                      className="px-3 py-1.5 text-sm bg-primary/10 text-primary hover:bg-primary/20 rounded-md transition-colors"
                    >
                      Manage Lessons
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-white bg-gray-800 rounded-md transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteModule(mod._id)}
                      className="p-1.5 text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
