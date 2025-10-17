'use client';

import { FilterOptions, InstitutionType, Subject, MaterialType } from '@/types';

interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

const institutionTypeOptions: { value: InstitutionType; label: string }[] = [
  { value: 'elementary', label: '小学校' },
  { value: 'junior-high', label: '中学校' },
  { value: 'high', label: '高校' },
];

const subjectOptions: { value: Subject; label: string }[] = [
  { value: 'japanese', label: '国語' },
  { value: 'math', label: '算数/数学' },
  { value: 'science', label: '理科' },
  { value: 'social-studies', label: '社会' },
  { value: 'english', label: '英語' },
  { value: 'music', label: '音楽' },
  { value: 'art', label: '美術' },
  { value: 'physical-education', label: '体育' },
  { value: 'home-economics', label: '家庭科' },
  { value: 'moral-education', label: '道徳' },
];

const materialTypeOptions: { value: MaterialType; label: string }[] = [
  { value: 'digital', label: 'デジタル' },
  { value: 'physical', label: '物理教材' },
];

export default function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const handleInstitutionTypeChange = (type: InstitutionType) => {
    onFilterChange({
      ...filters,
      institutionType: filters.institutionType === type ? undefined : type,
    });
  };

  const handleSubjectChange = (subject: Subject) => {
    onFilterChange({
      ...filters,
      subject: filters.subject === subject ? undefined : subject,
    });
  };

  const handleMaterialTypeChange = (type: MaterialType) => {
    onFilterChange({
      ...filters,
      materialType: filters.materialType === type ? undefined : type,
    });
  };

  const handlePriceChange = (minPrice: number | undefined, maxPrice: number | undefined) => {
    onFilterChange({
      ...filters,
      minPrice,
      maxPrice,
    });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">絞り込み検索</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            クリア
          </button>
        )}
      </div>

      {/* 教育機関の種類 */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">教育機関</h4>
        <div className="space-y-2">
          {institutionTypeOptions.map((option) => (
            <label key={option.value} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.institutionType === option.value}
                onChange={() => handleInstitutionTypeChange(option.value)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 教科 */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">教科</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {subjectOptions.map((option) => (
            <label key={option.value} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.subject === option.value}
                onChange={() => handleSubjectChange(option.value)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 教材タイプ */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">教材タイプ</h4>
        <div className="space-y-2">
          {materialTypeOptions.map((option) => (
            <label key={option.value} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.materialType === option.value}
                onChange={() => handleMaterialTypeChange(option.value)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 価格帯 */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">価格帯</h4>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">最小価格</label>
            <input
              type="number"
              value={filters.minPrice || ''}
              onChange={(e) =>
                handlePriceChange(
                  e.target.value ? Number(e.target.value) : undefined,
                  filters.maxPrice
                )
              }
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">最大価格</label>
            <input
              type="number"
              value={filters.maxPrice || ''}
              onChange={(e) =>
                handlePriceChange(
                  filters.minPrice,
                  e.target.value ? Number(e.target.value) : undefined
                )
              }
              placeholder="20000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
