"use client"

import React from "react"
import { InsightsHeader, ShipmentFilters } from "./InsightsHeader"
import { InsightsStatsGrid } from "./StatsCard"
import { ShipmentTable } from "./ShipmentTable"

export default function ShipmentInsights() {
  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <InsightsHeader />

      {/* Stats Grid */}
      <div>
        <InsightsStatsGrid />
      </div>

      {/* Search & Filters */}
      <ShipmentFilters />

      {/* Shipments Table */}
      <ShipmentTable />
    </div>
  )
}