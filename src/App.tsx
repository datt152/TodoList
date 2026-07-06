import toast, { Toaster } from 'react-hot-toast';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import { useCallback, useEffect, useState } from 'react';
import type { TodoRequest, TodoResponse } from './types/todo';
import TodoItem from './components/TodoItem';
import { todoApi } from './api/todoApi';
import ConfirmDialog from './components/ConfirmDialog';

export default function App() {
  const [todos, setTodos] = useState<TodoResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [completedFilter, setCompletedFilter] = useState<boolean | null>(null);
  const [editingTodo, setEditingTodo] = useState<TodoResponse | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await todoApi.getAll({ search: searchQuery, completed: completedFilter ?? undefined });
      const data = (res.data as any).content || res.data;
      setTodos(data);
    } catch {
      setError('Không thể tải danh sách công việc.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, completedFilter]);

  useEffect(() => {
    const timer = setTimeout(() => fetchTodos(), 300);
    return () => clearTimeout(timer);
  }, [fetchTodos]);

  const handleSubmit = async (data: TodoRequest) => {
    try {
      setSubmitLoading(true);
      if (editingTodo) {
        await todoApi.update(editingTodo.id, data);
        toast.success('Cập nhật thành công');
        setEditingTodo(null);
      } else {
        await todoApi.create(data);
        toast.success('Thêm thành công');
      }
      fetchTodos();
    } catch {
      toast.error('Có lỗi xảy ra');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleToggle = async (id: number) => {
    try {
      setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
      await todoApi.toggleStatus(id);
    } catch {
      fetchTodos();
      toast.error('Lỗi đổi trạng thái');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await todoApi.delete(deleteId);
      toast.success('Đã xóa');
      fetchTodos();
    } catch {
      toast.error('Lỗi khi xóa');
    } finally {
      setDeleteId(null);
    }
  };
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
        <TodoForm initialData={editingTodo} onSubmit={handleSubmit} onCancel={() => setEditingTodo(null)} isLoading={submitLoading} />

        {/* 3. Khối Danh sách và Filter */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <TodoFilter searchQuery={searchQuery} onSearchChange={setSearchQuery} completedFilter={completedFilter} onFilterChange={setCompletedFilter} />
          
          <div className="space-y-3 mt-5">
            {loading ? <p className="text-center py-10 text-gray-400">Đang tải...</p> : 
             todos.length === 0 ? <p className="text-center py-10 text-gray-500">Chưa có công việc nào.</p> :
             todos.map(t => <TodoItem key={t.id} todo={t} onToggle={handleToggle} onDelete={setDeleteId} onEdit={setEditingTodo} />)}
          </div>
        </div>
      </div>
      <ConfirmDialog isOpen={deleteId !== null} title="Xóa?" message="Bạn có chắc chắn muốn xóa?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}