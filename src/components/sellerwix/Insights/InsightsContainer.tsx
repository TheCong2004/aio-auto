"use client"

import React, { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FulfillmentInsights from "./FulfillmentInsights"
import ShipmentInsights from "./ShipmentInsights"
import SaleInsights from "./SaleInsights"
import ProductInsights from "./ProductInsights"
import PLInsights from "./PLInsights"
import { RotateCcw, Settings, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InsightsContainer() {
  const [activeTab, setActiveTab] = useState("shipment")

  return (
    <div className="w-full bg-background min-h-screen">
      <Tabs 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="w-full"
      >
        {/* Header Navigation with Tabs */}
        <div className="flex items-center border-b w-full">
          <h1 className="text-xl font-bold text-[#2d4361] pr-8">Insights</h1>
          
          <TabsList className="bg-transparent border-b-0 rounded-none justify-start h-auto p-0">
            <TabsTrigger 
              value="fulfillment"
              className="rounded-none border-b-2 border-none data-[state=active]:border-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-3 py-4 text-sm font-medium"
            >
              Fulfillment
            </TabsTrigger>
            <TabsTrigger 
              value="shipment"
              className="rounded-none border-b-2 border-none data-[state=active]:border-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-3 py-4 text-sm font-medium"
            >
              Shipment
            </TabsTrigger>
            <TabsTrigger 
              value="sale"
              className="rounded-none border-b-2 border-none data-[state=active]:border-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-3 py-4 text-sm font-medium"
            >
              Sale
            </TabsTrigger>
            <TabsTrigger 
              value="product"
              className="rounded-none border-b-2 border-none data-[state=active]:border-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-3 py-4 text-sm font-medium"
            >
              Product
            </TabsTrigger>
            <TabsTrigger 
              value="pl"
              className="rounded-none border-b-2 border-none data-[state=active]:border-blue-500 data-[state=active]:bg-white data-[state=active]:text-blue-500 px-3 py-4 text-sm font-medium"
            >
              P&L
            </TabsTrigger>
          </TabsList>
          
          <div className="flex items-center gap-2 text-gray-500 ml-auto">
            <Button 
              variant="ghost" 
              size="icon"
              className="h-6 w-6 text-blue-500 hover:bg-blue-50"
            >
              <RotateCcw size={14} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="h-6 w-6 hover:bg-gray-50"
            >
              <Settings size={14} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="h-6 w-6 text-blue-500 hover:bg-blue-50"
            >
              <Clock size={14} />
            </Button>
          </div>
        </div>

        {/* Tab Content */}
          <TabsContent value="fulfillment" className="mt-0">
            <FulfillmentInsights />
          </TabsContent>
          
          <TabsContent value="shipment" className="mt-0">
            <ShipmentInsights />
          </TabsContent>
          
          <TabsContent value="sale" className="mt-0">
            <SaleInsights />
          </TabsContent>
          
          <TabsContent value="product" className="mt-0">
            <ProductInsights />
          </TabsContent>
          
          <TabsContent value="pl" className="mt-0">
            <PLInsights />
          </TabsContent>
        </Tabs>
      </div>
  )
}
