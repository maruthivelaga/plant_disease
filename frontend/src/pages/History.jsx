import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { formatDate, formatConfidence, getSeverityBadgeClass, getStatusBadgeClass, getImageUrl } from '../utils/helpers';
import { PLANT_TYPES } from '../utils/constants';
import { usePagination } from '../hooks/useApi';
import { LoadingSpinner } from '../components/common/Loading';
import TreeBackground from '../components/animations/TreeBackground';

const History = ({ user }) => {
  const [detections, setDetections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    plantType: '',
    status: '',
    dateRange: '30' // days
  });

  const pagination = usePagination(1, 10);

  useEffect(() => {
    loadHistory();
  }, [pagination.currentPage, pagination.pageSize, filters]);

  const loadHistory = async () => {
    try {
      setIsLoading(true);

      const queryFilters = {
        page: pagination.currentPage,
        limit: pagination.pageSize,
        ...filters
      };

      // Add date filtering
      if (filters.dateRange && filters.dateRange !== 'all') {
        const days = parseInt(filters.dateRange);
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        queryFilters.startDate = startDate.toISOString();
      }

      const params = new URLSearchParams();
      Object.keys(queryFilters).forEach(key => {
        if (queryFilters[key]) params.append(key, queryFilters[key]);
      });

      const response = await axios.get(`/api/disease/history?${params.toString()}`);
      setDetections(response.data.detections || []);
      pagination.setPaginationData(response.data.pagination);
    } catch (error) {
      console.error('Error loading history:', error);
      setDetections([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
    pagination.goToPage(1); // Reset to first page when filtering
  };

  const clearFilters = () => {
    setFilters({
      plantType: '',
      status: '',
      dateRange: '30'
    });
  };

  const getPlantTypeLabel = (value) => {
    const plant = PLANT_TYPES.find(p => p.value === value);
    return plant ? `${plant.emoji} ${plant.label}` : value;
  };

  if (isLoading && detections.length === 0) {
    return (
      <div className="page-container flex items-center justify-center">
        <LoadingSpinner size="large" text="Loading your scan history..." />
      </div>
    );
  }

  return (
    <div className="page-container relative">
      <TreeBackground />

      <div className="content-container relative z-10">
        <div className="text-center mb-8 animate-slideInDown">
          <h1 className="section-title">
            📊 Scan History
          </h1>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Track your plant disease detection history and monitor treatment progress over time.
          </p>
        </div>

        {/* Filters */}
        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-xl font-semibold text-emerald-600 mb-4 flex items-center">
            <span className="mr-2">🔍</span>
            Filter Results
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="form-label">Plant Type</label>
              <select
                value={filters.plantType}
                onChange={(e) => handleFilterChange('plantType', e.target.value)}
                className="form-input"
              >
                <option value="">All Plants</option>
                {PLANT_TYPES.map((plant) => (
                  <option key={plant.value} value={plant.value}>
                    {plant.emoji} {plant.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="form-input"
              >
                <option value="">All Status</option>
                <option value="detected">🔍 Detected</option>
                <option value="confirmed">✅ Confirmed</option>
                <option value="treated">💊 Treated</option>
                <option value="resolved">✅ Resolved</option>
              </select>
            </div>

            <div>
              <label className="form-label">Time Period</label>
              <select
                value={filters.dateRange}
                onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                className="form-input"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 3 months</option>
                <option value="365">Last year</option>
                <option value="all">All time</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="btn-outline w-full"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <span className="text-emerald-700 font-medium">
              {pagination.totalItems} total scans
            </span>
            {isLoading && <LoadingSpinner size="small" />}
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm text-emerald-700">Show:</label>
            <select
              value={pagination.pageSize}
              onChange={(e) => pagination.changePageSize(parseInt(e.target.value))}
              className="border border-emerald-300 rounded px-2 py-1 text-sm"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        {/* Detection History Table */}
        {detections.length > 0 ? (
          <div className="space-y-4 animate-fadeIn">
            {/* Desktop Table */}
            <div className="hidden lg:block card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-emerald-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">
                        Image
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">
                        Plant & Disease
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">
                        Severity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">
                        Confidence
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {detections.map((detection) => (
                      <tr key={detection._id} className="hover:bg-emerald-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <img
                            src={getImageUrl(detection.imageUrl)}
                            alt="Plant scan"
                            className="h-12 w-12 rounded-lg object-cover shadow-sm"
                            onError={(e) => {
                              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyMEM4Ljk1IDIwIDIwIDguOTUgMjAgMjBTOC45NSAyMCAyMCAyMFoiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+';
                            }}
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {getPlantTypeLabel(detection.plantType)}
                            </div>
                            <div className="text-sm text-gray-500">
                              {detection.detectionResults[0]?.diseaseName || 'Unknown'}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={getSeverityBadgeClass(detection.detectionResults[0]?.severity || 'moderate')}>
                            {detection.detectionResults[0]?.severity || 'Unknown'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatConfidence(detection.detectionResults[0]?.confidence)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={getStatusBadgeClass(detection.status)}>
                            {detection.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(detection.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {detections.map((detection) => (
                <div key={detection._id} className="card">
                  <div className="flex items-start space-x-4">
                    <img
                      src={getImageUrl(detection.imageUrl)}
                      alt="Plant scan"
                      className="h-16 w-16 rounded-lg object-cover shadow-sm flex-shrink-0"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyMEM4Ljk1IDIwIDIwIDguOTUgMjAgMjBTOC45NSAyMCAyMCAyMFoiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+';
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {getPlantTypeLabel(detection.plantType)}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {detection.detectionResults[0]?.diseaseName || 'Unknown'}
                          </p>
                        </div>
                        <div className="ml-2 flex-shrink-0">
                          <span className={getStatusBadgeClass(detection.status)}>
                            {detection.status}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className={getSeverityBadgeClass(detection.detectionResults[0]?.severity || 'moderate')}>
                            {detection.detectionResults[0]?.severity || 'Unknown'}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatConfidence(detection.detectionResults[0]?.confidence)}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {formatDate(detection.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="card text-center py-12 animate-fadeIn">
            <div className="text-6xl mb-4 opacity-50">📊</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No scan history found
            </h3>
            <p className="text-gray-500 mb-6">
              {Object.values(filters).some(f => f && f !== '30') 
                ? 'Try adjusting your filters or scan your first plant to get started.'
                : 'Scan your first plant to get started with disease detection.'
              }
            </p>
            <button
              onClick={() => window.location.href = '/disease-recognition'}
              className="btn-primary"
            >
              <span className="mr-2">🔍</span>
              Start First Scan
            </button>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between mt-8 card">
            <div className="text-sm text-gray-700">
              Showing {((pagination.currentPage - 1) * pagination.pageSize) + 1} to{' '}
              {Math.min(pagination.currentPage * pagination.pageSize, pagination.totalItems)} of{' '}
              {pagination.totalItems} results
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={pagination.goToPreviousPage}
                disabled={!pagination.hasPreviousPage}
                className="btn-outline text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => pagination.goToPage(page)}
                      className={`px-3 py-1 rounded text-sm ${
                        pagination.currentPage === page
                          ? 'bg-emerald-600 text-white'
                          : 'text-emerald-600 hover:bg-emerald-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={pagination.goToNextPage}
                disabled={!pagination.hasNextPage}
                className="btn-outline text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
