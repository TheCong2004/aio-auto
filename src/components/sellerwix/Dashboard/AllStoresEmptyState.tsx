"use client";

import React, { useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Package, 
  Palette, 
  Eye,
  ShoppingBag,
  User,
  CreditCard,
  Gift,
  TrendingUp,
  BarChart3,
  PieChart
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import dynamic from "next/dynamic";
import dayjs from "dayjs";

const BarChartComponent = dynamic(() => import("@/components/charts/recharts/BarChartComponent"), {
  ssr: false,
  loading: () => <div className="h-64 w-full bg-slate-50 animate-pulse rounded-xl" />
});

const PieChartComponent = dynamic(() => import("@/components/charts/recharts/PieChartComponent"), {
  ssr: false,
  loading: () => <div className="h-64 w-full bg-slate-50 animate-pulse rounded-xl" />
});


const Dashboard = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const features = [
    {
      icon: <ShoppingBag className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-100",
      title: "Product Management",
      description: "Manage your products seamlessly in one place.",
    },
    {
      icon: <Palette className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-100",
      title: "Design Management",
      description: "Upload your art & choose products to increase sales.",
    },
    {
      icon: <User className="w-6 h-6 text-indigo-600" />,
      bg: "bg-indigo-100",
      title: "Your Profile",
      description: "Customize your shop to make it memorable.",
    },
    {
      icon: <CreditCard className="w-6 h-6 text-emerald-600" />,
      bg: "bg-emerald-100",
      title: "Payment Settings",
      description: "Confirm details to open your shop and get paid.",
    },
  ];

  const faqs = [
    {
      question: "When do I get paid?",
      description: "If eligible, meeting the Payment Threshold triggers monthly processing, and payments should arrive in your account by the 15th.",
      link: "Read more",
    },
    {
      question: "Why haven't I been paid?",
      description: "The clock keeps ticking and you're yet to receive your payment? There are three main reasons why this might be happening...",
      link: "Read more",
    },
    {
      question: "How to setup tax?",
      description: "Learn how to configure your tax settings properly to comply with local regulations and avoid penalties.",
      link: "Read more",
    },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 3);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 3) % 3);

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-8 space-y-8">
      
      {/* --- FEATURE CARDS --- */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <Card key={index} className="transition-all hover:shadow-md border-slate-200/60">
              <CardHeader className="pb-2">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${feature.bg}`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* --- HERO CAROUSEL --- */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="destructive" className="px-2 py-0.5 rounded-md font-bold tracking-wider text-[10px]">NEW</Badge>
          <h2 className="text-xl font-semibold tracking-tight">New Features</h2>
        </div>

        <Card className="overflow-hidden border-0 shadow-lg relative group">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 min-h-[320px] flex items-center px-6 md:px-16 py-12 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/10 text-white flex items-center justify-center hover:bg-black/20 backdrop-blur-sm transition-all z-10 opacity-0 group-hover:opacity-100">
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center z-10 relative">
              <div className="text-white space-y-6">
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                  Boost Your Sales with Google Ads!
                </h3>
                <p className="text-blue-100 md:text-lg leading-relaxed max-w-md">
                  Discover our new feature that allows you to register and manage Google Ads directly from the dashboard.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="secondary" size="lg" className="font-semibold rounded-full">
                    Get started now
                  </Button>
                  <Button variant="ghost" size="lg" className="text-white hover:bg-white/20 hover:text-white rounded-full">
                    Learn more
                  </Button>
                </div>
              </div>

              <div className="hidden md:flex justify-end">
                <div className="w-72 h-64 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  <BarChart3 className="w-24 h-24 text-white/50" />
                </div>
              </div>
            </div>

            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/10 text-white flex items-center justify-center hover:bg-black/20 backdrop-blur-sm transition-all z-10 opacity-0 group-hover:opacity-100">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Card>
      </section>

      {/* --- PROMO BANNERS --- */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card className="overflow-hidden border-slate-200/60">
          <CardContent className="p-0 sm:flex items-stretch h-full">
            <div className="bg-gradient-to-br from-purple-100 to-pink-50 p-8 sm:w-2/5 flex flex-col justify-center items-center text-center border-b sm:border-b-0 sm:border-r border-slate-200/50">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                <Gift className="w-8 h-8 text-purple-600" />
              </div>
              <p className="font-semibold text-purple-900">CustomYourPrint</p>
            </div>
            <div className="p-8 sm:w-3/5 flex flex-col justify-center space-y-4 bg-white">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Self-fulfill with CustomYourPrint
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Working with industry leaders, select the correct printing partner to access lower production costs, color variety, and shorter shipping times.
              </p>
              <div>
                <Button variant="outline" className="gap-2 rounded-full">
                  Try now <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-slate-200/60">
          <CardContent className="p-0 sm:flex items-stretch h-full">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-50 p-8 sm:w-2/5 flex flex-col justify-center items-center text-center border-b sm:border-b-0 sm:border-r border-slate-200/50">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <p className="font-semibold text-blue-900">Google Ads</p>
            </div>
            <div className="p-8 sm:w-3/5 flex flex-col justify-center space-y-4 bg-white">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Unlock Business Potential
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reach your ideal customers precisely when they&apos;re searching for products like yours. Create targeted ads that appear on search results.
              </p>
              <div>
                <Button variant="outline" className="gap-2 rounded-full">
                  Boost now <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* --- REPORTS & STATS --- */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Overview Report</h2>
        
        {/* Metric Cards (Chuẩn layout Shadcn) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Package, label: "Total Products", value: "1,240", desc: "+12% from last month" },
            { icon: Palette, label: "Total Designs", value: "385", desc: "+4% from last month" },
            { icon: Eye, label: "Product Views", value: "12,490", desc: "+24% from last month" },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-slate-200/60 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </CardTitle>
                  <Icon className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Date Filter & Charts */}
        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="space-y-1.5 flex-1 max-w-[200px]">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Start Date</label>
                <Input type="date" defaultValue={dayjs().subtract(7, 'day').format('YYYY-MM-DD')} className="text-sm bg-slate-50/50" />
              </div>
              <div className="space-y-1.5 flex-1 max-w-[200px]">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">End Date</label>
                <Input type="date" defaultValue={dayjs().format('YYYY-MM-DD')} className="text-sm bg-slate-50/50" />
              </div>
            </div>
            <Button className="w-full sm:w-auto">Apply Filter</Button>
          </CardHeader>
          
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recharts Chart 1 */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Orders Overview</h4>
                <div className="h-64 rounded-xl border border-slate-100 bg-white p-4">
                  <BarChartComponent />
                </div>
              </div>
              {/* Recharts Chart 2 */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Revenue Distribution</h4>
                <div className="h-64 rounded-xl border border-slate-100 bg-white p-4">
                  <PieChartComponent />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="space-y-4 pt-4">
        <h2 className="text-xl font-semibold tracking-tight">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border-slate-200/60 shadow-sm hover:border-slate-300 transition-colors flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold leading-tight">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {faq.description}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="link" className="p-0 h-auto text-indigo-600 font-semibold gap-1">
                  {faq.link} <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;