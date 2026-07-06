import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    // Wrapper ngoài cùng: Nền sáng, full màn hình, padding linh hoạt
    <div className="min-h-screen bg-slate-50 text-gray-900 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <Toaster position="top-right" />
      
      {/* Container chính: Giới hạn độ rộng để không bị loãng trên màn hình to */}
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* 1. Phần Header */}
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Quản lý Công việc</h1>
          <p className="mt-2 text-sm text-gray-500">Bài test Intern Developer</p>
        </header>

        {/* 2. Khối Form (Tạm thời là khung rỗng) */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-400 border-b border-dashed pb-2 mb-4">Khu vực Form Thêm/Sửa</h2>
          <div className="h-24 bg-gray-50 rounded border border-gray-200 flex items-center justify-center text-gray-400">
            [ Component TodoForm sẽ nằm ở đây ]
          </div>
        </div>

        {/* 3. Khối Danh sách và Filter (Tạm thời là khung rỗng) */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
          
          <div className="h-12 bg-gray-50 rounded border border-gray-200 mb-6 flex items-center justify-center text-gray-400">
            [ Component TodoFilter sẽ nằm ở đây ]
          </div>

          <div className="space-y-3">
            <div className="h-20 bg-gray-50 rounded border border-gray-200 flex items-center justify-center text-gray-400">
              [ Component TodoItem 1 ]
            </div>
            <div className="h-20 bg-gray-50 rounded border border-gray-200 flex items-center justify-center text-gray-400">
              [ Component TodoItem 2 ]
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}