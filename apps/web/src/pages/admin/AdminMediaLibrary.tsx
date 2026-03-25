import { useState, useEffect, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, FileAudio, Video, Search, CheckCircle } from 'lucide-react';
import { apiClient } from '../../api/client';

interface MediaAsset {
  _id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  createdAt: string;
}

export const AdminMediaLibrary = () => {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchAssets = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get<MediaAsset[]>('/admin/media');
      if (res.success) {
        setAssets(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('accessToken');
      const res = await fetch('http://localhost:3000/api/v1/admin/media/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        fetchAssets();
      } else {
        alert(data.message || 'Upload failed');
      }
    } catch (err) {
      alert('Upload failed');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Media Library</h1>
          <p className="text-gray-400">Manage images, audio, and video files for your courses.</p>
        </div>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*,video/*,audio/*" 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="btn-primary flex items-center gap-2"
        >
          {isUploading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
          ) : (
            <UploadCloud size={18} />
          )}
          Upload File
        </button>
      </div>

      <div className="card p-0 overflow-hidden mb-6">
        <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search files..." 
              className="input-field pl-10 h-10 w-full"
            />
          </div>
          <div className="text-sm text-gray-400">
            {assets.length} items
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : assets.length === 0 ? (
          <div className="p-12 text-center border-dashed border-2 border-gray-800 m-6 rounded-xl">
            <UploadCloud size={48} className="mx-auto text-gray-700 mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No files uploaded yet</h3>
            <p className="text-gray-500 mb-6">Drag and drop or click upload to add media files.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
            {assets.map((asset) => (
              <div key={asset._id} className="group relative rounded-lg border border-gray-800 bg-gray-900 overflow-hidden hover:border-primary/50 transition-colors">
                <div className="aspect-square bg-gray-950 flex flex-col items-center justify-center p-4 relative">
                  {asset.mimeType.startsWith('image/') ? (
                    <img 
                      src={`http://localhost:3000${asset.url}`} 
                      alt={asset.originalName} 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : asset.mimeType.startsWith('video/') ? (
                    <Video size={32} className="text-purple-400 mb-2" />
                  ) : (
                    <FileAudio size={32} className="text-emerald-400 mb-2" />
                  )}
                  
                  {/* Overlay for non-image or hover */}
                  <div className={`absolute inset-0 bg-gray-900/80 items-center justify-center gap-2 flex-col opacity-0 group-hover:opacity-100 transition-opacity ${!asset.mimeType.startsWith('image/') ? 'flex opacity-100 bg-transparent' : 'flex'}`}>
                    <button 
                      className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-xs transition"
                      onClick={() => {
                        navigator.clipboard.writeText(asset.url);
                        alert('URL copied to clipboard!');
                      }}
                    >
                      Copy URL
                    </button>
                    {!asset.mimeType.startsWith('image/') && (
                      <div className="text-xs text-center text-gray-400 truncate w-full px-2 mt-2">
                        {asset.originalName}
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-2 border-t border-gray-800 bg-gray-900 flex justify-between items-center text-xs text-gray-500">
                  <span className="truncate flex-1 pr-2" title={asset.originalName}>{asset.originalName}</span>
                  <span className="shrink-0">{formatSize(asset.size)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
