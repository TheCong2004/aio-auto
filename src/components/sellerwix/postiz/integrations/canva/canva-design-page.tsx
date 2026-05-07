'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Script from 'next/script';

export const dynamic = 'force-dynamic';

function CanvaDesignContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState('Đang khởi tạo kết nối...');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const clientId = process.env.NEXT_PUBLIC_CANVA_APP_ID || process.env.NEXT_PUBLIC_CANVA_CLIENT_ID || 'OC-AZ3ATAqelnVG';
  const appOrigin = process.env.NEXT_PUBLIC_CANVA_APP_ORIGIN;
  const returnUrl = searchParams.get('return_url') || '/dashboard/admin/postiz/launches';

  const scriptSrc = appOrigin 
    ? `${appOrigin}/_canva/api.js` 
    : `/libs/canva-sdk.js?v=${Date.now()}`;

  const handleScriptLoad = async () => {
    console.log('Canva SDK loaded successfully');
    try {
      const win = window as any;
      
      // Kiểm tra cả Connect và DesignButton (đôi khi bị nhầm)
      const CanvaSDK = win.Canva?.Connect || win.Canva?.DesignButton;
      
      if (!CanvaSDK) {
        throw new Error("Không tìm thấy bộ thư viện Canva (Connect/DesignButton) trong window.");
      }

      const initFn = CanvaSDK.init || CanvaSDK.initialize;
      if (!initFn) {
        throw new Error("Không tìm thấy hàm khởi tạo trong Canva SDK.");
      }

      const canva = await initFn({ clientId });
      
      setStatus('Đang mở trình thiết kế...');
      
      // Thử mở với cấu trúc của Connect SDK
      await canva.design.open({
        type: 'image',
        dimensions: {
          width: parseInt(searchParams.get('width') || '1080'),
          height: parseInt(searchParams.get('height') || '1080'),
        },
        onExport: async (exportResult: any) => {
          console.log('Canva export result:', exportResult);
          try {
            const response = await fetch(exportResult.url);
            const blob = await response.blob();
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64data = reader.result as string;
              sessionStorage.setItem('canva_export_image', base64data);
              window.location.href = returnUrl;
            };
            reader.readAsDataURL(blob);
          } catch (fetchErr) {
            console.error('Error fetching exported image:', fetchErr);
            const target = new URL(returnUrl, window.location.origin);
            target.searchParams.set('canva_image_url', exportResult.url);
            window.location.href = target.toString();
          }
        },
        onClose: () => {
          window.location.href = returnUrl;
        },
      });
    } catch (e: any) {
      console.error('Canva Error:', e);
      setLoading(false);
      setError('Lỗi: ' + (e.message || 'Không rõ nguyên nhân'));
    }
  };

  const handleScriptError = () => {
    setLoading(false);
    setError(`Không thể tải thư viện Canva. 
    \nURL: ${scriptSrc}
    \nClient ID: ${clientId}
    \nNếu bạn đang dùng localhost, hãy chắc chắn đã whitelist http://localhost:3000 trong Canva Developer Portal.`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white font-sans">
      <Script 
        src={scriptSrc}
        onLoad={handleScriptLoad}
        onError={handleScriptError}
        strategy="lazyOnload"
      />
      
      <div className="text-center p-10 max-w-sm w-full">
        {loading && !error && (
          <div className="w-16 h-16 border-4 border-[#00c4cc] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
        )}
        <h1 className="text-2xl font-black mb-2 text-gray-900 tracking-tight">Canva Connect</h1>
        <p className="text-slate-500 font-medium">{error ? 'Có lỗi xảy ra' : status}</p>
        <p className="text-slate-400 text-xs mt-2">Vui lòng giữ cửa sổ này để trình thiết kế hoạt động.</p>
        
        {error && (
          <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-3xl animate-in fade-in zoom-in duration-300">
            <p className="text-red-700 font-bold mb-2 text-sm">Thông báo</p>
            <p className="text-red-600 text-xs mb-4 leading-relaxed">{error}</p>
            <button 
              onClick={() => {
                const script = document.createElement('script');
                script.src = scriptSrc;
                script.onload = handleScriptLoad;
                script.onerror = handleScriptError;
                document.body.appendChild(script);
                setLoading(true);
                setError(null);
              }}
              className="w-full py-3 bg-blue-600 text-white rounded-full text-xs font-bold shadow-md hover:bg-blue-700 transition-all mb-2"
            >
              Thử nạp lại thư viện (Raw)
            </button>
            <button 
              onClick={() => window.location.reload()} 
              className="w-full py-3 bg-red-600 text-white rounded-full text-xs font-bold shadow-md hover:bg-red-700 transition-all"
            >
              Tải lại trang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CanvaDesignPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen font-medium text-gray-400">Loading...</div>}>
      <CanvaDesignContent />
    </Suspense>
  );
}