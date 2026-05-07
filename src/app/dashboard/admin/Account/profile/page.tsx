"use client";

import React from "react";
import { Camera, User, Lock, Link as LinkIcon, CreditCard, Pencil } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PersonalInformation = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 items-start">
        
        {/* --- LEFT SIDEBAR: PROFILE & NAVIGATION --- */}
        <div className="w-full lg:w-[320px] shrink-0 bg-white rounded-md shadow-sm border border-slate-200/80 overflow-hidden">
          
          {/* Cover & Avatar Section */}
          <div className="relative">
            {/* Fake Cover Image (Màu xám giống ảnh) */}
            <div className="h-32 bg-slate-500 w-full relative">
              <button className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded flex items-center justify-center text-[#7367f0] shadow-sm hover:bg-slate-50">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            
            {/* Fake Avatar (Áo xanh) */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-white bg-[#0052cc] shadow-sm overflow-hidden flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#0047b3] rounded-t-3xl mt-8"></div>
                </div>
                {/* Edit Avatar Button */}
                <button className="absolute bottom-0 right-0 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm text-slate-500 hover:text-slate-700">
                  <Pencil className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="pt-16 pb-6 px-6 text-center border-b border-slate-200/80">
            <h2 className="text-xl font-semibold text-slate-700">công</h2>
            <p className="text-sm text-slate-500 mt-1">sadasdasd</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 py-4 border-b border-slate-200/80">
            <div className="text-center border-r border-slate-200/80">
              <div className="text-lg font-bold text-slate-700">0</div>
              <div className="text-xs text-slate-400 font-medium">Products</div>
            </div>
            <div className="text-center border-r border-slate-200/80">
              <div className="text-lg font-bold text-slate-700">0</div>
              <div className="text-xs text-slate-400 font-medium">Designs</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">0</div>
              <div className="text-xs text-slate-400 font-medium">Score</div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="p-3 space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-2.5 bg-[#eff0ff] text-[#7367f0] rounded-md font-medium text-sm transition-colors">
              <User className="w-4 h-4" />
              Personal Information
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-md font-medium text-sm transition-colors">
              <Lock className="w-4 h-4" />
              Change Password
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-md font-medium text-sm transition-colors">
              <LinkIcon className="w-4 h-4" />
              Connected Accounts
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-md font-medium text-sm transition-colors">
              <CreditCard className="w-4 h-4" />
              Payment Settings
            </button>
          </div>
        </div>

        {/* --- RIGHT CONTENT: FORM --- */}
        <div className="flex-1 bg-white rounded-md shadow-sm border border-slate-200/80 p-6 md:p-8">
          
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-slate-700 mb-2">
              Personal Information
            </h1>
            <p className="text-sm text-slate-500">
              You can inject a little more personality into your profile and help people recognize you across Printerval by uploading an avatar (an image, photo or other graphic icon of &quot;you&quot;).
            </p>
          </div>

          <div className="space-y-5">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                NAME (*)
              </label>
              <Input defaultValue="công" className="bg-white border-slate-200 focus-visible:ring-[#7367f0]" />
            </div>

            {/* Email & URL (Disabled look) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  EMAIL (*)
                </label>
                <Input defaultValue="thecong2610@gmail.com" readOnly className="bg-slate-100 text-slate-500 border-slate-200 focus-visible:ring-0" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  URL (*)
                </label>
                <Input defaultValue="cong" readOnly className="bg-slate-100 text-slate-500 border-slate-200 focus-visible:ring-0" />
              </div>
            </div>

            {/* Phone & Zip */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  PHONE
                </label>
                <Input placeholder="Phone" className="bg-white border-slate-200 focus-visible:ring-[#7367f0]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  ZIP CODE
                </label>
                <Input defaultValue="231465" className="bg-white border-slate-200 focus-visible:ring-[#7367f0]" />
              </div>
            </div>

            {/* Country & Province */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  COUNTRY(*)
                </label>
                <Select defaultValue="vn">
                  <SelectTrigger className="bg-white border-slate-200 text-slate-700 focus:ring-[#7367f0]">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vn">VIET NAM</SelectItem>
                    <SelectItem value="us">UNITED STATES</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  PROVINCE
                </label>
                <Select>
                  <SelectTrigger className="bg-white border-slate-200 text-slate-500 focus:ring-[#7367f0]">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hn">Ha Noi</SelectItem>
                    <SelectItem value="hcm">Ho Chi Minh</SelectItem>
                    <SelectItem value="dn">Da Nang</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Address (Disabled look) */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                ADDRESS
              </label>
              <Input defaultValue="thecong2610@gmail.com" readOnly className="bg-slate-100 text-slate-500 border-slate-200 focus-visible:ring-0" />
            </div>

            {/* Textareas */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                BIO
              </label>
              <textarea 
                defaultValue="sadasdasd"
                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7367f0] resize-y"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                DESCRIPTION
              </label>
              <textarea 
                placeholder="Description"
                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7367f0] resize-y"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                QUOTE
              </label>
              <textarea 
                placeholder="Quote"
                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7367f0] resize-y"
              />
            </div>

            {/* Update Button */}
            <div className="pt-2">
              <Button className="bg-[#7367f0] hover:bg-[#7367f0]/90 text-white font-medium px-6 h-10 rounded-md">
                Update Profile
              </Button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default PersonalInformation;