

import Button from "@/components/ui/button/Button";
import { Search, User, ImageIcon, FileText, MoreVertical, Edit, Trash2, Palette } from "lucide-react";

type ArtworkType = {
  id: number;
  name: string;
  type: "Image" | "Vector" | "PSD";
  status: string;
  thumbnail?: string;
  createdBy: {
    name: string;
    avatar?: string;
  };
  createdAt: string;
};

const mockArtworks: ArtworkType[] = [];

const tabs = ["All", "Image", "Vector", "PSD"];

const typeIcon = (type: string) => {
  switch (type) {
    case "Image":
      return <ImageIcon className="w-4 h-4 text-blue-500" />;
    case "Vector":
      return <Palette className="w-4 h-4 text-green-500" />;
    case "PSD":
      return <FileText className="w-4 h-4 text-indigo-500" />;
    default:
      return <FileText className="w-4 h-4 text-slate-400" />;
  }
};

const ArtworksDashboard = () => {
  return (
    <div className="p-8 min-h-screen bg-slate-50">
      <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Palette className="w-7 h-7 text-indigo-500" /> Artworks
          </h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Search artworks..."
              className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
          </div>
        </div>
        <Button variant="primary" size="md">Add Artwork</Button>
      </div>
      <div className="mb-4 flex gap-2">
        {tabs.map((tab) => (
          <Button key={tab} variant="outline" size="sm">{tab}</Button>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-slate-500 border-b">
                <th className="px-4 py-2 text-left font-semibold">Artwork</th>
                <th className="px-4 py-2 text-left font-semibold">Type</th>
                <th className="px-4 py-2 text-left font-semibold">Status</th>
                <th className="px-4 py-2 text-left font-semibold">Created By</th>
                <th className="px-4 py-2 text-left font-semibold">Created At</th>
                <th className="px-4 py-2 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockArtworks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-slate-400 py-8">No artworks found.</td>
                </tr>
              ) : (
                mockArtworks.map((art) => (
                  <tr key={art.id} className="border-b last:border-0">
                    <td className="px-4 py-2 flex items-center gap-2">
                      {art.thumbnail ? (
                        <img src={art.thumbnail} alt={art.name} className="w-10 h-10 rounded object-cover border" />
                      ) : (
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-slate-100 text-slate-400 border">
                          <ImageIcon className="w-5 h-5" />
                        </span>
                      )}
                      <span>{art.name}</span>
                    </td>
                    <td className="px-4 py-2 flex items-center gap-2">{typeIcon(art.type)}<span>{art.type}</span></td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${art.status === "Active" ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-400"}`}>{art.status}</span>
                    </td>
                    <td className="px-4 py-2 flex items-center gap-2">
                      {art.createdBy.avatar ? (
                        <img src={art.createdBy.avatar} alt={art.createdBy.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-400">
                          <User className="w-4 h-4" />
                        </span>
                      )}
                      <span>{art.createdBy.name}</span>
                    </td>
                    <td className="px-4 py-2">{art.createdAt}</td>
                    <td className="px-4 py-2">
                      <div className="flex gap-2">
                        <button className="p-1 rounded hover:bg-slate-100"><Edit className="w-4 h-4 text-indigo-500" /></button>
                        <button className="p-1 rounded hover:bg-slate-100"><Trash2 className="w-4 h-4 text-rose-500" /></button>
                        <button className="p-1 rounded hover:bg-slate-100"><MoreVertical className="w-4 h-4 text-slate-400" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4 text-xs text-slate-500">
          <div>Rows per page:</div>
          <div>0 of 0</div>
        </div>
      </div>
    </div>
  );
};

export default ArtworksDashboard;
