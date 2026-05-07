'use client';

import React, { useState, useEffect } from 'react';

export default function IpInfor() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIPData = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://myip.cloudmini.net/api/ip-quality-analysis?');
        
        if (!res.ok) throw new Error('Failed to fetch IP data');
        
        const json = await res.json();
        setData(json);
      } catch (err: any) {
        setError(err.message || 'Không thể lấy thông tin IP');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchIPData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang phân tích IP của bạn...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-8 text-center bg-red-50 border border-red-200 rounded-xl">
        <p className="text-red-600 font-medium">Lỗi: {error}</p>
        <p className="text-sm text-gray-500 mt-2">Vui lòng thử tải lại trang</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-3xl font-bold text-gray-900">IP Information</h1>
        <p className="mt-2 text-gray-600">
          IP Quality Analysis &amp; Geolocation • Dữ liệu thời gian thực từ nhiều nguồn
        </p>
      </div>

      {data && (
        <div className="space-y-6">
          {/* Card Tổng quan IP */}
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border-l-4 border-blue-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Địa chỉ IP hiện tại</p>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-wider mt-1 font-mono">
                {data.ip || 'Chưa xác định'}
              </h2>
              <p className="mt-3 text-sm md:text-base text-gray-600 font-medium bg-gray-100 inline-block px-4 py-1.5 rounded-full">
                Loại: <span className="font-semibold">{data.analysis?.type || 'Unknown'}</span> • 
                Trạng thái: <span className="font-semibold">{data.analysis?.proxy || 'Unknown'}</span>
              </p>
            </div>

            <div className="text-center md:text-right bg-gray-50 p-6 rounded-2xl w-full md:w-auto">
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Điểm Chất Lượng IP</p>
              <div className="flex items-center justify-center md:justify-end gap-3">
                <span
                  className={`text-6xl font-black tracking-tighter ${
                    (data.analysis?.quality?.score || 0) >= 90 ? 'text-green-600' :
                    (data.analysis?.quality?.score || 0) >= 70 ? 'text-yellow-500' : 'text-red-600'
                  }`}
                >
                  {data.analysis?.quality?.score || 0}
                </span>
                <span className="text-2xl text-gray-400 font-medium">/100</span>
              </div>
              <p className={`mt-2 text-lg font-bold uppercase tracking-wide ${
                data.analysis?.quality?.level === 'Excellent' ? 'text-green-700' : 'text-gray-700'
              }`}>
                {data.analysis?.quality?.level || 'N/A'}
              </p>
            </div>
          </div>

          {/* Grid chi tiết AbuseIPDB + Scamalytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AbuseIPDB */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
                <span className="bg-indigo-100 text-indigo-600 p-3 rounded-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                AbuseIPDB
              </h3>
              <div className="space-y-5 text-sm">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">Điểm lạm dụng</span>
                  <span className="font-bold text-green-600">{data.individual_results?.AbuseIPDB?.quality?.abuse_confidence || 0}%</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">Tổng báo cáo</span>
                  <span className="font-bold">{data.individual_results?.AbuseIPDB?.quality?.total_reports || 0}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">ISP</span>
                  <span className="font-medium text-right max-w-[220px] truncate">
                    {data.individual_results?.AbuseIPDB?.raw?.isp || 'Chưa xác định'}
                  </span>
                </div>
              </div>
            </div>

            {/* Scamalytics */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
                <span className="bg-orange-100 text-orange-600 p-3 rounded-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </span>
                Scamalytics
              </h3>
              <div className="space-y-5 text-sm">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">Điểm gian lận</span>
                  <span className="font-bold text-green-600">{data.individual_results?.Scamalytics?.quality?.fraud_score || 0}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">Mức rủi ro</span>
                  <span className="font-bold uppercase">{data.individual_results?.Scamalytics?.quality?.risk_level || 'Thấp'}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">Proxy / VPN / Tor</span>
                  <span className="font-medium text-green-600">Clean IP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Phần lỗi (nếu có) */}
          {data.errors && Object.keys(data.errors).length > 0 && (
            <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl">
              <h4 className="font-bold text-amber-800 mb-3">Cảnh báo từ các nhà cung cấp</h4>
              <ul className="space-y-2 text-sm text-amber-700">
                {Object.entries(data.errors).map(([provider, msg]) => (
                  <li key={provider} className="flex gap-2">
                    <span className="font-medium">• {provider}:</span> 
                    <span>{String(msg)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Gợi ý thêm các tool khác */}
      <div className="text-xs text-gray-500 pt-4 border-t">
        MyIP • IP Information • Connectivity Test • WebRTC Test • DNS Leak Test • Speed Test
      </div>
    </div>
  );
}