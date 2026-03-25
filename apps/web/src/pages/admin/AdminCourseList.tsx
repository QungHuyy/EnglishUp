import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, MoreVertical, Edit2, Trash2, Eye, BookOpen } from 'lucide-react';
import { Course, CourseStatus, PaginationMeta } from '@englishup/shared-types';
import { apiClient } from '../../api/client';

export const AdminCourseList = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchCourses = async (search = '') => {
    try {
      setIsLoading(true);
      const res = await apiClient.get<Course[]>(`/admin/courses?search=${search}`);
      if (res.success) {
        setCourses(res.data || []);
        setMeta(res.meta as unknown as PaginationMeta);
      }
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCourses(searchQuery);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      await apiClient.delete(`/admin/courses/${id}`);
      fetchCourses(searchQuery);
    } catch (error) {
      console.error('Failed to delete course', error);
      alert('Failed to delete course');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Courses</h1>
          <p className="text-gray-400">Manage all courses and curricula</p>
        </div>
        <Link to="/admin/courses/new" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> New Course
        </Link>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="input-field pl-10 h-10 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="text-sm text-gray-400">
            {meta?.total || 0} courses total
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800/50 border-b border-gray-800">
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Course</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Status</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Level</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Modules/Lessons</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Created</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mx-auto"></div>
                  </td>
                </tr>
              ) : courses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    No courses found. Create your first course!
                  </td>
                </tr>
              ) : (
                courses.map((course) => (
                  <tr key={course.slug} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white group-hover:text-primary transition-colors">{course.title}</div>
                      <div className="text-sm text-gray-500 truncate max-w-[200px]">{course.shortDescription}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full border ${
                        course.status === CourseStatus.PUBLISHED 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : course.status === CourseStatus.DRAFT
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                      }`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300">
                      {course.level}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {course.moduleCountCache} / {course.lessonCountCache}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(course.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link to={`/courses/${course.slug}`} target="_blank" className="p-2 text-gray-400 hover:text-white bg-gray-800 rounded-md hover:bg-gray-700 transition-colors" title="View in User Portal">
                          <Eye size={16} />
                        </Link>
                        <Link to={`/admin/courses/${course._id}`} className="p-2 text-indigo-400 hover:text-white bg-indigo-500/10 rounded-md hover:bg-indigo-500/20 transition-colors" title="Manage Curriculum (Modules & Lessons)">
                          <BookOpen size={16} />
                        </Link>
                        <Link to={`/admin/courses/${course._id}/edit`} className="p-2 text-primary hover:text-white bg-primary/10 rounded-md hover:bg-primary/20 transition-colors" title="Edit Course Metadata">
                          <Edit2 size={16} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(course._id)}
                          className="p-2 text-red-400 hover:text-red-300 bg-red-400/10 rounded-md hover:bg-red-400/20 transition-colors" 
                          title="Delete Course"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        {meta && meta.totalPages > 1 && (
          <div className="p-4 border-t border-gray-800 flex justify-between items-center text-sm text-gray-400 bg-gray-900/50">
            <div>Showing page {meta.page} of {meta.totalPages}</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 disabled:opacity-50" disabled={meta.page === 1}>Previous</button>
              <button className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 disabled:opacity-50" disabled={meta.page === meta.totalPages}>Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
