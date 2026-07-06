import { Search } from 'lucide-react';

interface TodoFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  completedFilter: boolean | null; // null = Tất cả, false = Chưa xong, true = Đã xong
  onFilterChange: (value: boolean | null) => void;
}

export default function TodoFilter({ 
  searchQuery, 
  onSearchChange, 
  completedFilter, 
  onFilterChange 
}: TodoFilterProps) {
  
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Ô tìm kiếm */}
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm kiếm công việc..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all bg-white text-gray-900"
        />
      </div>
      
      {/* Bộ lọc trạng thái */}
      <div className="flex bg-gray-100 p-1 rounded-xl shrink-0">
        <button
          type="button"
          onClick={() => onFilterChange(null)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            completedFilter === null
              ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' 
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50' 
          }`}
        >
          Tất cả
        </button>
        <button
          type="button"
          onClick={() => onFilterChange(false)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            completedFilter === false
              ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' 
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50' 
          }`}
        >
          Chưa xong
        </button>
        <button
          type="button"
          onClick={() => onFilterChange(true)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            completedFilter === true
              ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' 
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50' 
          }`}
        >
          Đã xong
        </button>
      </div>
    </div>
  );
}