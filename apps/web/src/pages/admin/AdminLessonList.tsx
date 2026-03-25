import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lesson, LessonStatus, LessonType, CourseStatus } from '@englishup/shared-types';
import { apiClient } from '../../api/client';
import { ArrowLeft, Edit2, Plus, GripVertical, Trash2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface Module {
  _id: string;
  courseId: string;
  title: string;
  orderIndex: number;
  status: CourseStatus;
}

export const AdminLessonList = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const courseId = searchParams.get('courseId') || "650000000000000000000000";

  const [mod, setMod] = useState<Module | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Since we don't have a GET /module/:id endpoint explicitly implemented (or wait, do we?),
        // let's assume we fetch lessons by moduleId directly.
        // If we want module details, we might need it, but for now let's just fetch lessons.
        const lesRes = await apiClient.get<Lesson[]>(`/admin/lessons?moduleId=${moduleId}`);
        if (lesRes.success) {
          setLessons(lesRes.data || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    if (moduleId) fetchData();
  }, [moduleId]);

  const handleCreateLesson = async () => {
    const title = window.prompt("Enter Lesson Title:");
    if (!title) return;

    try {
      const res = await apiClient.post<Lesson>('/admin/lessons', {
        moduleId,
        courseId,
        title,
        type: LessonType.TEXT,
        status: LessonStatus.DRAFT
      });
      if (res.success) {
        setLessons([...lessons, res.data]);
        navigate(`/admin/lessons/${res.data._id}/edit`);
      }
    } catch (err) {
      alert("Failed to create lesson: " + (err as any).response?.data?.message || "");
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!window.confirm("Delete this lesson?")) return;
    try {
      await apiClient.delete(`/admin/lessons/${lessonId}`);
      setLessons(lessons.filter(l => l._id !== lessonId));
    } catch (err) {
      alert("Failed to delete lesson");
    }
  };

  if (isLoading) return <div className="p-12 text-center text-primary">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="flex items-start justify-between mb-8 pb-8 border-b border-gray-800">
        <div className="flex gap-4 items-start">
          <button 
            onClick={() => navigate(-1)}
            className="mt-1 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-800 text-gray-400 border border-gray-700">
                Module Lessons
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Manage Lessons</h1>
            <p className="text-gray-400">Add, reorder, and edit lesson content blocks inside this module.</p>
          </div>
        </div>
        
        <button onClick={handleCreateLesson} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Lesson
        </button>
      </div>

      <div className="space-y-4">
        {lessons.length === 0 ? (
          <div className="card p-12 text-center border-dashed border-2 border-gray-800 bg-transparent">
            <h3 className="text-lg font-medium text-gray-300 mb-2">No lessons in this module</h3>
            <p className="text-gray-500 mb-6">Create your first lesson to start adding content to this module.</p>
            <button onClick={handleCreateLesson} className="btn-primary mx-auto flex items-center gap-2">
              <Plus size={18} /> Create First Lesson
            </button>
          </div>
        ) : (
          lessons.map((lesson, index) => (
            <div key={lesson._id} className="card p-0 border border-gray-800 overflow-hidden group">
              <div className="flex items-center bg-gray-900 px-4 py-4 gap-4 border-b border-gray-800/50">
                <button className="cursor-grab text-gray-600 hover:text-gray-400 active:cursor-grabbing">
                  <GripVertical size={20} />
                </button>
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-sm font-bold text-gray-400 shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-white mb-1 group-hover:text-primary transition-colors">{lesson.title}</h3>
                  <div className="text-xs text-gray-500 flex gap-4">
                    <span>Type: {lesson.type}</span>
                    <span>Status: {lesson.status}</span>
                    <span>Blocks: {lesson.blocks?.length || 0}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => navigate(`/admin/lessons/${lesson._id}/edit`)} 
                    className="px-3 py-1.5 text-sm bg-primary/10 text-primary hover:bg-primary/20 rounded-md transition-colors"
                  >
                    Edit Content
                  </button>
                  <button 
                    onClick={() => handleDeleteLesson(lesson._id)}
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
  );
};
