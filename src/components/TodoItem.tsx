import { CheckCircle2, Circle, Trash2, Edit2, Calendar } from 'lucide-react';
import type { TodoResponse } from '../types/todo';

interface TodoItemProps {
  todo: TodoResponse;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (todo: TodoResponse) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  // Hàm format ngày tháng cho dễ đọc với người dùng Việt Nam
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit', 
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  return (
    <div className={`group relative bg-white p-5 rounded-xl border transition-all duration-200 hover:shadow-md ${
      todo.completed ? 'border-gray-200 opacity-75 bg-gray-50' : 'border-gray-200 shadow-sm'
    }`}>
      <div className="flex gap-4 items-start">
        
        {/* Nút Toggle (Check/Uncheck) */}
        <button
          onClick={() => onToggle(todo.id)}
          className="mt-1 shrink-0 transition-transform active:scale-95 focus:outline-none"
        >
          {todo.completed ? (
            <CheckCircle2 className="w-6 h-6 text-green-500 fill-green-50" />
          ) : (
            <Circle className="w-6 h-6 text-gray-300 hover:text-blue-500 transition-colors" />
          )}
        </button>

        {/* Nội dung chính */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1.5">
            <h3 className={`text-base font-semibold truncate ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {todo.title}
            </h3>
            {/* Badge Trạng thái */}
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium w-fit ${
              todo.completed ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20'
            }`}>
              {todo.completed ? 'Đã xong' : 'Chưa xong'}
            </span>
          </div>
          
          {todo.description && (
            <p className={`text-sm mb-3 line-clamp-2 ${todo.completed ? 'text-gray-400' : 'text-gray-600'}`}>
              {todo.description}
            </p>
          )}

          <div className="flex items-center text-xs text-gray-400 font-medium">
            <Calendar className="w-3.5 h-3.5 mr-1" />
            {formatDate(todo.updatedAt || todo.createdAt)}
          </div>
        </div>

        {/* Các nút hành động */}
        <div className="flex flex-col sm:flex-row gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4 sm:relative sm:top-0 sm:right-0">
          <button
            onClick={() => onEdit(todo)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none"
            title="Chỉnh sửa"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none"
            title="Xóa"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}