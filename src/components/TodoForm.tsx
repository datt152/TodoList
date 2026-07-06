import { useState, useEffect } from 'react';
import type { TodoRequest, TodoResponse } from '../types/todo';

interface TodoFormProps {
  initialData?: TodoResponse | null;
  onSubmit: (data: TodoRequest) => Promise<void>;
  onCancel?: () => void;
  isLoading: boolean;
}

export default function TodoForm({ initialData, onSubmit, onCancel, isLoading }: TodoFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description || '');
      setError('');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề công việc.');
      return;
    }
    setError('');
    
    await onSubmit({ title: title.trim(), description: description.trim() });
    
    if (!initialData) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 transition-all">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
        {initialData ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Tiêu đề <span className='text-red-500'>*</span>
          </label>
          <input
            id='title'
            type="text"
            placeholder="Nhập tiêu đề công việc ..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isLoading}
            className={`w-full px-4 py-2.5 rounded-lg border focus:ring-2 outline-none transition-all ${
              error ? 'border-red-300 focus:ring-red-100 focus:border-red-400' : 'border-gray-300 focus:ring-blue-100 focus:border-blue-500'
            } text-gray-900 bg-white disabled:bg-gray-50`}
          />
          {error && <p className="text-red-500 text-sm mt-1.5 ml-1 font-medium">{error}</p>}
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Mô tả
          </label>
          <textarea
            id='description'
            placeholder="Mô tả chi tiết (không bắt buộc)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isLoading}
            rows={2}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none text-gray-900 bg-white disabled:bg-gray-50"
          />
        </div>
        
        <div className="flex justify-end gap-3 pt-2">
          {initialData && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="px-5 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-60"
            >
              Hủy bỏ
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center shadow-sm"
          >
            {isLoading ? 'Đang xử lý...' : initialData ? 'Cập nhật' : 'Thêm công việc'}
          </button>
        </div>
      </form>
    </div>
  );
}