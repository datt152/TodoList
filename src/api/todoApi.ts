import type { PageResponse, TodoRequest, TodoResponse } from '../types/todo';
import axiosClient from './axiosClient';

export const todoApi = {
  // Lấy danh sách (hỗ trợ phân trang, tìm kiếm và lọc trạng thái)
  getAll: (params?: { search?: string; completed?: boolean; page?: number; limit?: number }) => 
    axiosClient.get<PageResponse<TodoResponse>>('/todos', { params }),

  // Thêm mới công việc
  create: (data: TodoRequest) => 
    axiosClient.post<TodoResponse>('/todos', data),

  // Cập nhật tiêu đề và mô tả
  update: (id: number, data: TodoRequest) => 
    axiosClient.put<TodoResponse>(`/todos/${id}`, data),

  // Bật/tắt trạng thái hoàn thành (completed)
  toggleStatus: (id: number) => 
    axiosClient.patch<TodoResponse>(`/todos/${id}/status`),

  // Xóa công việc
  delete: (id: number) => 
    axiosClient.delete(`/todos/${id}`)
};