import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Search,
  Settings,
  MoreVertical,
  Filter,
  Download,
  CheckCircle,
  UserPlus,
  Building,
  Table,
  ArrowUpDown,
  Sparkles,
  User,
  ChevronRight,
  Play,
  ExternalLink,
  Briefcase,
  Factory,
  Store,
  Zap,
  Globe,
  Code,
  ShoppingBag,
  TrendingUp,
  Target,
  Rocket,
} from 'lucide-react';
import clsx from 'clsx';

export interface DataRow {
  id: string | number;
  name: string;
  company: string;
  companyWebsite: string;
  linkedinUrl: string;
  emailStatus: 'Email Found' | 'Run condition not met';
  [key: string]: any;
}

export interface GridColumn {
  id: string;
  label: string;
  sortable?: boolean;
  visible?: boolean;
  width?: string;
}

interface DataGridProps {
  columns: GridColumn[];
  data: DataRow[];
  onRowClick?: (row: DataRow) => void;
  rowsPerPage?: number;
}

const CompanyLogo: React.FC<{ company: string }> = ({ company }) => {
  const companyLower = company.toLowerCase();
  
  const iconMap: { [key: string]: React.ReactNode } = {
    'google': <Globe className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'amazon': <ShoppingBag className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'linkedin': <Briefcase className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'microsoft': <Code className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'apple': <Target className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'meta': <Rocket className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'tesla': <Zap className="w-5 h-5 text-gray-700" strokeWidth={2} />,
    'netflix': <TrendingUp className="w-5 h-5 text-gray-700" strokeWidth={2} />,
  };
  
  const matchedKey = Object.keys(iconMap).find(key => 
    companyLower.includes(key) || key.includes(companyLower)
  );
  
  if (matchedKey) {
    return <>{iconMap[matchedKey]}</>;
  }
  
  const iconOptions = [Building, Factory, Store, Briefcase, Globe, Code];
  const iconIndex = company.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % iconOptions.length;
  const IconComponent = iconOptions[iconIndex];
  
  return <IconComponent className="w-5 h-5 text-gray-600" strokeWidth={2} />;
};

const DataGrid: React.FC<DataGridProps> = ({
  columns,
  data,
  onRowClick,
  rowsPerPage = 10,
}) => {
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(new Set());
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(
    new Set(columns.map(c => c.id))
  );
  const [showColumnToggle, setShowColumnToggle] = useState(false);
  const [notifications, setNotifications] = useState({
    settings: true,
    moreOptions: true,
    filter: true,
    export: true,
  });

  const dismissNotification = (key: 'settings' | 'moreOptions' | 'filter' | 'export') => {
    setNotifications(prev => ({ ...prev, [key]: false }));
  };

  const filteredData = useMemo(() => {
    return data.filter(row =>
      Object.values(row).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredData, sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(sortedData.length / rowsPerPage);

  const handleSort = (columnId: string) => {
    setSortConfig(prevConfig => {
      if (prevConfig?.key === columnId) {
        return {
          key: columnId,
          direction: prevConfig.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { key: columnId, direction: 'asc' };
    });
  };

  const handleSelectRow = (rowId: string | number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newSelected = new Set(selectedRows);
    if (newSelected.has(rowId)) {
      newSelected.delete(rowId);
    } else {
      newSelected.add(rowId);
    }
    setSelectedRows(newSelected);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map(row => row.id)));
    }
  };

  const toggleColumnVisibility = (columnId: string) => {
    const newVisible = new Set(visibleColumns);
    if (newVisible.has(columnId)) {
      newVisible.delete(columnId);
    } else {
      newVisible.add(columnId);
    }
    setVisibleColumns(newVisible);
  };

  const visibleColumnsArray = useMemo(() => {
    return columns.filter(col => visibleColumns.has(col.id));
  }, [columns, visibleColumns]);

  return (
    <div className="w-full bg-white overflow-hidden">
      <div className="py-4 border-b border-gray-300 w-full">
        <div className="flex items-center justify-between mb-4 px-6">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-black">Grid Data</h2>
            <span className="text-sm text-black opacity-70">
              {filteredData.length} records
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowColumnToggle(!showColumnToggle);
                dismissNotification('settings');
              }}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 group"
              title="Toggle columns"
            >
              <Settings className="w-5 h-5 text-black group-hover:text-black transition-colors" strokeWidth={2} />
              {notifications.settings && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full border-2 border-white shadow-sm animate-pulse"></span>
              )}
            </button>
            <button
              onClick={() => dismissNotification('moreOptions')}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 group"
              title="More options"
            >
              <MoreVertical className="w-5 h-5 text-black group-hover:text-black transition-colors" strokeWidth={2} />
              {notifications.moreOptions && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full border-2 border-white shadow-sm animate-pulse"></span>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4 flex-wrap px-6">
          <button className="relative px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-black">
            <div className="flex items-center gap-1">
              <UserPlus className="w-3.5 h-3.5 text-blue-500" strokeWidth={2} />
              <Building className="w-3.5 h-3.5 text-green-500" strokeWidth={2} />
            </div>
            <span>Load Data</span>
            <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">1</span>
          </button>

          <button className="relative px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-black">
            <Table className="w-3.5 h-3.5" strokeWidth={2} />
            <span>2000 Rows</span>
            <span className="absolute top-0 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
          </button>

          <button className="relative px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-black">
            <Table className="w-3.5 h-3.5" strokeWidth={2} />
            <span>16/20 Columns</span>
            <span className="absolute top-0 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
          </button>

          <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-black">
            <ArrowUpDown className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Sort by</span>
          </button>

          <button 
            onClick={() => dismissNotification('filter')}
            className="relative px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-black"
          >
            <Filter className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Filter</span>
            {notifications.filter && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">1</span>
            )}
          </button>

    
          <div className="flex items-center gap-2 ml-auto">
          
            <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-black">
              <span>Action</span>
              <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
            </button>

            <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-900 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium text-white">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Enrichment</span>
              <div className="w-px h-4 bg-gray-600 mx-1"></div>
              <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
            </button>

            <button className="w-8 h-8 bg-gradient-to-br from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 rounded-full transition-all flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {showColumnToggle && (
          <div className="mb-4 p-4 bg-gray-50 rounded-lg animate-slide-in border border-gray-200 mx-6">
            <p className="text-sm font-medium mb-3 text-black">Show/Hide Columns</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {columns.map(col => (
                <label
                  key={col.id}
                  className="flex items-center gap-2 cursor-pointer hover:bg-white p-2 rounded transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={visibleColumns.has(col.id)}
                    onChange={() => toggleColumnVisibility(col.id)}
                    className="w-4 h-4 text-black rounded"
                  />
                  <span className="text-sm text-black">{col.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 px-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black opacity-60" strokeWidth={2} />
            <input
              type="text"
              placeholder="Search across all columns..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent bg-white text-black"
            />
          </div>
          <button 
            onClick={() => dismissNotification('filter')}
            className="relative px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200 flex items-center gap-2 text-black font-medium bg-white group"
          >
            <Filter className="w-4 h-4 text-black group-hover:text-black transition-colors" strokeWidth={2} />
            <span className="hidden sm:inline">Filter</span>
            {notifications.filter && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white shadow-sm animate-pulse"></span>
            )}
          </button>
          <button 
            onClick={() => dismissNotification('export')}
            className="relative px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200 flex items-center gap-2 text-black font-medium bg-white group"
          >
            <Download className="w-4 h-4 text-black group-hover:text-black transition-colors" strokeWidth={2} />
            <span className="hidden sm:inline">Export</span>
            {notifications.export && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white shadow-sm animate-pulse"></span>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border-x-0 border-t border-b border-gray-300 scroll-smooth" style={{ scrollBehavior: 'smooth' }}>
        <table className="w-full border-collapse min-w-max">
          <thead className="bg-gray-50">
            <tr>
              <th className="w-12 px-2 py-2 text-center text-xs font-semibold text-black border border-gray-300 bg-gray-100">
                <div className="flex flex-col items-center gap-1">
                  <button 
                    className="p-1 rounded hover:bg-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    disabled
                    onClick={(e) => e.stopPropagation()}
                    title="Play"
                  >
                    <Play className="w-3 h-3 text-gray-400" strokeWidth={2} />
                  </button>
                  <span>#</span>
                </div>
              </th>
              <th className="w-12 px-2 py-2 text-center border border-gray-300 bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 text-gray-900 rounded cursor-pointer"
                />
              </th>
              {visibleColumnsArray.map(col => (
                <th
                  key={col.id}
                  className={clsx(
                    'px-3 py-2 text-left text-xs font-semibold text-black border border-gray-300 bg-gray-50',
                    col.sortable && 'cursor-pointer hover:bg-gray-200 transition-colors'
                  )}
                  onClick={() => col.sortable && handleSort(col.id)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && (
                      <div className="flex flex-col">
                        {sortConfig?.key === col.id && sortConfig.direction === 'asc' ? (
                          <ChevronUp className="w-3 h-3 text-black" strokeWidth={2.5} />
                        ) : sortConfig?.key === col.id && sortConfig.direction === 'desc' ? (
                          <ChevronDown className="w-3 h-3 text-black" strokeWidth={2.5} />
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-black opacity-40" strokeWidth={2} />
                        )}
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, index) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className={clsx(
                  'hover:bg-blue-50 transition-colors cursor-pointer',
                  selectedRows.has(row.id) && 'bg-blue-100'
                )}
              >
                <td className="px-2 py-2 text-center text-xs text-gray-600 border border-gray-300 bg-gray-50 font-mono">
                  {((currentPage - 1) * rowsPerPage) + index + 1}
                </td>
                <td className="px-2 py-2 text-center border border-gray-300">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(row.id)}
                    onChange={(e) => handleSelectRow(row.id, e as any)}
                    className="w-4 h-4 text-gray-900 rounded cursor-pointer"
                    onClick={(e) => e.stopPropagation()}
                  />
                </td>
                {visibleColumnsArray.map(col => (
                  <td
                    key={`${row.id}-${col.id}`}
                    className="px-3 py-2 text-sm text-black border border-gray-300 whitespace-nowrap"
                  >
                    {col.id === 'name' ? (
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-600" strokeWidth={2} />
                        <span>{row[col.id]}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-blue-400" strokeWidth={2} />
                      </div>
                    ) : col.id === 'lastUpdated' ? (
                      <span className="text-gray-600">Oct 12, 2024 at 14:08 PM</span>
                    ) : col.id === 'company' ? (
                      <div className="flex items-center gap-2">
                        <CompanyLogo company={row[col.id]} />
                        <span>{row[col.id]}</span>
                      </div>
                    ) : col.id === 'emailStatus' ? (
                      <div className="flex items-center gap-2">
                        {row[col.id] === 'Email Found' ? (
                          <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 rounded-full">
                            <CheckCircle className="w-3.5 h-3.5 text-green-600" strokeWidth={2.5} />
                            <span className="text-sm text-gray-700">{row[col.id]}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-orange-600">{row[col.id]}</span>
                        )}
                        <ChevronRight className="w-3.5 h-3.5 text-blue-400" strokeWidth={2} />
                      </div>
                    ) : col.id === 'companyWebsite' || col.id === 'linkedinUrl' ? (
                      <div className="flex items-center gap-2">
                        <ExternalLink className="w-3.5 h-3.5 text-gray-500" strokeWidth={2} />
                        <a
                          href={row[col.id]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-black hover:underline truncate max-w-xs"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {col.id === 'linkedinUrl' ? 'https://www.linkedin.com...' : row[col.id]}
                        </a>
                      </div>
                    ) : col.id === 'leadSource' ? (
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">{row[col.id]}</span>
                      </div>
                    ) : col.id === 'leadAge' ? (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">{row[col.id]}</span>
                      </div>
                    ) : (
                      <span className="truncate max-w-xs block">{row[col.id]}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-300 flex items-center justify-between bg-white w-full">
        <div className="text-sm text-black" style={{ opacity: 0.7 }}>
          Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, sortedData.length)} of {sortedData.length} results
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors bg-white"
          >
            ← Previous
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(Math.max(0, currentPage - 2), Math.min(totalPages, currentPage + 1))
              .map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={clsx(
                    'px-3 py-2 rounded-lg transition-colors',
                    currentPage === page
                      ? 'bg-black text-white font-medium'
                      : 'border border-gray-300 hover:bg-gray-100 bg-white'
                  )}
                >
                  {page}
                </button>
              ))}
          </div>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors bg-white"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataGrid;
