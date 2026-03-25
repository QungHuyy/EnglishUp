import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CourseStatus, TargetLevel, LearningPolicy } from '@englishup/shared-types';
import { apiClient } from '../../api/client';
import { ArrowLeft, Save } from 'lucide-react';

export const AdminCourseForm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    description: '',
    level: TargetLevel.BEGINNER,
    learningPolicy: LearningPolicy.FREE,
    status: CourseStatus.DRAFT,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!id);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      const fetchCourse = async () => {
        try {
          const res = await apiClient.get<any>(`/admin/courses/${id}`);
          if (res.success && res.data) {
            setFormData({
              title: res.data.title || '',
              shortDescription: res.data.shortDescription || '',
              description: res.data.description || '',
              level: res.data.level || TargetLevel.BEGINNER,
              learningPolicy: res.data.learningPolicy || LearningPolicy.FREE,
              status: res.data.status || CourseStatus.DRAFT,
            });
          }
        } catch (err) {
          setError('Failed to load course details');
        } finally {
          setIsLoading(false);
        }
      };
      fetchCourse();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      let res;
      if (id) {
        res = await apiClient.patch(`/admin/courses/${id}`, formData);
      } else {
        res = await apiClient.post('/admin/courses', formData);
      }
      if (res.success) {
        navigate('/admin/courses');
      } else {
        setError(res.message || 'Failed to create course');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'An error occurred while creating course');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/admin/courses')}
          className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-bold">{id ? 'Edit Course' : 'New Course'}</h1>
          <p className="text-gray-400">{id ? 'Update course details' : 'Create a new course to add to the platform'}</p>
        </div>
      </div>

      <div className="card p-8">
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="py-12 text-center text-primary">Loading course details...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300">Course Title <span className="text-red-400">*</span></label>
              <input 
                type="text" 
                name="title"
                value={formData.title} 
                onChange={handleChange}
                className="input-field w-full" 
                placeholder="e.g. Master English Pronunciation in 30 Days"
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300">Short Description <span className="text-red-400">*</span></label>
              <input 
                type="text" 
                name="shortDescription"
                value={formData.shortDescription} 
                onChange={handleChange}
                className="input-field w-full" 
                placeholder="A brief summary for the course card"
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300">Detailed Description</label>
              <textarea 
                name="description"
                value={formData.description} 
                onChange={handleChange}
                className="input-field w-full min-h-[120px] py-3" 
                placeholder="Full course description"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Target Level</label>
              <select 
                name="level"
                value={formData.level} 
                onChange={handleChange}
                className="input-field w-full"
              >
                {Object.values(TargetLevel).map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Learning Policy</label>
              <select 
                name="learningPolicy"
                value={formData.learningPolicy} 
                onChange={handleChange}
                className="input-field w-full"
              >
                {Object.values(LearningPolicy).map(policy => (
                  <option key={policy} value={policy}>{policy}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Status</label>
              <select 
                name="status"
                value={formData.status} 
                onChange={handleChange}
                className="input-field w-full"
              >
                {Object.values(CourseStatus).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-800 flex justify-end gap-4">
            <button 
              type="button" 
              onClick={() => navigate('/admin/courses')}
              className="btn-secondary px-6"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary px-8 flex items-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              ) : (
                <><Save size={18} /> Save Course</>
              )}
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
};
