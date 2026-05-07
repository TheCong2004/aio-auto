

import Button from "@/components/ui/button/Button";
import { Search, User, ImageIcon, FileText, MoreVertical, Edit, Trash2, Layers, FileStack } from "lucide-react";

type AssetType = {
  id: number;
  name: string;
  type: "Image" | "Vector" | "Mockup" | "Other";
  status: string;
  thumbnail?: string;
  uploadedBy: {
    name: string;
    avatar?: string;
  };
  uploadedAt: string;
};

const mockAssets: AssetType[] = [];

const tabs = ["All", "Images", "Vectors", "Mockups", "Others"];

const typeIcon = (type: string) => {
  switch (type) {
    case "Image":
      return <ImageIcon className="w-4 h-4 text-blue-500" />;
    case "Vector":
      return <Layers className="w-4 h-4 text-green-500" />;
    case "Mockup":
      return <FileStack className="w-4 h-4 text-indigo-500" />;
    default:
      return <FileText className="w-4 h-4 text-slate-400" />;
  }
};

const AssetsDashboard = () => {
  return (
    <div className="p-8 min-h-screen bg-slate-50">
      <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-7 h-7 text-indigo-500" /> Assets
          </h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Search assets..."
              className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
          </div>
        </div>
        <Button variant="primary" size="md">Add Asset</Button>
      </div>
      <div className="mb-4 flex gap-2">
        {tabs.map((tab) => (
          <Button key={tab} variant="outline" size="sm">{tab}</Button>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        {mockAssets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <img src="/images/empty-state/assets-empty.svg" alt="Empty state illustration" className="w-40 h-40 mb-4 opacity-60" />
            <div className="text-lg text-slate-500 mb-2">No assets found.</div>
            <div className="text-slate-400 mb-6">Start by adding a new asset to your library.</div>
            <Button variant="outline" size="md">Add Asset</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockAssets.map((asset) => (
              <div key={asset.id} className="bg-slate-50 border rounded-xl p-4 flex flex-col gap-3 shadow-sm">
                <div className="flex items-center gap-2">
                  {asset.thumbnail ? (
                    <img src={asset.thumbnail} alt={asset.name} className="w-16 h-16 rounded object-cover border" />
                  ) : (
                    <span className="inline-flex items-center justify-center w-16 h-16 rounded bg-slate-100 text-slate-400 border">
                      {typeIcon(asset.type)}
                    </span>
                  )}
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900">{asset.name}</div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      {typeIcon(asset.type)}<span>{asset.type}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1 rounded hover:bg-slate-100"><Edit className="w-4 h-4 text-indigo-500" /></button>
                    <button className="p-1 rounded hover:bg-slate-100"><Trash2 className="w-4 h-4 text-rose-500" /></button>
                    <button className="p-1 rounded hover:bg-slate-100"><MoreVertical className="w-4 h-4 text-slate-400" /></button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  Uploaded by:
                  {asset.uploadedBy.avatar ? (
                    <img src={asset.uploadedBy.avatar} alt={asset.uploadedBy.name} className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-400">
                      <User className="w-3 h-3" />
                    </span>
                  )}
                  <span>{asset.uploadedBy.name}</span>
                  <span className="ml-auto">{asset.uploadedAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetsDashboard;
