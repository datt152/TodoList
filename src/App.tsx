import toast, { Toaster } from 'react-hot-toast';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import { useState } from 'react';
import type { TodoResponse } from './types/todo';
import TodoItem from './components/TodoItem';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [completedFilter, setCompletedFilter] = useState<boolean | null>(null);
  const mockTodos: TodoResponse[] = [
    {
      id: 1,
      title: 'Tích hợp API Backend',
      description: 'Sử dụng axios để gọi các endpoint API từ Spring Boot. Xử lý lỗi cẩn thận.',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      title: 'Thiết kế giao diện Light Theme',
      description: null, // Test trường hợp không có mô tả
      completed: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];
  return (
    // Wrapper ngoài cùng: Nền sáng, full màn hình, padding linh hoạt
    <div className="min-h-screen bg-slate-50 text-gray-900 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <Toaster position="top-right" />
      
      {/* Container chính: Giới hạn độ rộng để không bị loãng trên màn hình to */}
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* 1. Phần Header */}
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Quản lý Công việc</h1>
        </header>

        {/* 2. Khối Form */}
        <TodoForm 
          onSubmit={async (data) => { 
            // Hiển thị loading toast
            const toastId = toast.loading('Đang lưu công việc...');
            
            try {
              // Giả lập API
              await new Promise(r => setTimeout(r, 1000)); 
              
              // Cập nhật toast thành công
              toast.success('Đã thêm công việc thành công!', { id: toastId });
            } catch (err) {
              // Cập nhật toast báo lỗi
              toast.error('Có lỗi xảy ra!', { id: toastId });
            }
          }} 
          isLoading={false} 
        />

        {/* 3. Khối Danh sách và Filter */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
          
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 mb-5">
           <TodoFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            completedFilter={completedFilter}
            onFilterChange={setCompletedFilter}
          />
          </div>
          {/* Render danh sách TodoItem */}
          <div className="space-y-3">
            {mockTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={(id) => toast(`Bấm đổi trạng thái ID: ${id}`)}
                onDelete={(id) => toast.error(`Bấm xóa ID: ${id}`)}
                onEdit={(todo) => toast.success(`Bấm sửa: ${todo.title}`)}
              />
            ))}
          </div>
          
        </div>
      </div>
    </div>
  );
}