"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Package,
  CreditCard,
  User,
  Settings,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
} from "lucide-react";

interface HistoryRecord {
  id: string;
  action: string;
  type: "order" | "payment" | "shipment" | "user" | "system" | "product";
  actor: string;
  timestamp: string;
  description: string;
  status: "success" | "pending" | "failed";
  relatedEntity: string;
}

const historyData: HistoryRecord[] = [
  {
    id: "H001",
    action: "Order Created",
    type: "order",
    actor: "Nguyễn Văn A",
    timestamp: "2026-03-31 14:32",
    description: "New order #ORD-2026-5428 placed by customer",
    status: "success",
    relatedEntity: "#ORD-2026-5428",
  },
  {
    id: "H002",
    action: "Payment Received",
    type: "payment",
    actor: "System",
    timestamp: "2026-03-31 14:35",
    description: "Payment of $450.00 received via Stripe",
    status: "success",
    relatedEntity: "STRIPE-PAY-8392",
  },
  {
    id: "H003",
    action: "Shipment Updated",
    type: "shipment",
    actor: "Trần Văn B",
    timestamp: "2026-03-31 15:12",
    description: "Order marked as shipped with tracking ID",
    status: "success",
    relatedEntity: "#ORD-2026-5425",
  },
  {
    id: "H004",
    action: "User Login",
    type: "user",
    actor: "Admin User",
    timestamp: "2026-03-31 09:45",
    description: "User logged in from 192.168.1.105",
    status: "success",
    relatedEntity: "admin@sellerwix.com",
  },
  {
    id: "H005",
    action: "System Maintenance",
    type: "system",
    actor: "System",
    timestamp: "2026-03-31 02:00",
    description: "Scheduled database backup completed successfully",
    status: "success",
    relatedEntity: "DB-BACKUP-2026-31",
  },
  {
    id: "H006",
    action: "Payment Failed",
    type: "payment",
    actor: "System",
    timestamp: "2026-03-30 18:23",
    description: "Payment processing failed - card declined",
    status: "failed",
    relatedEntity: "STRIPE-PAY-8321",
  },
  {
    id: "H007",
    action: "Product Added",
    type: "product",
    actor: "Lê Thị C",
    timestamp: "2026-03-30 16:50",
    description: "New product 'Wireless Headphones' added to catalog",
    status: "success",
    relatedEntity: "PRD-2026-789",
  },
  {
    id: "H008",
    action: "Shipment Delay",
    type: "shipment",
    actor: "System",
    timestamp: "2026-03-30 10:15",
    description: "Order delayed - carrier notification received",
    status: "pending",
    relatedEntity: "#ORD-2026-5420",
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case "order":
      return <Package className="w-4 h-4" />;
    case "payment":
      return <CreditCard className="w-4 h-4" />;
    case "shipment":
      return <AlertTriangle className="w-4 h-4" />;
    case "user":
      return <User className="w-4 h-4" />;
    case "system":
      return <Settings className="w-4 h-4" />;
    case "product":
      return <Package className="w-4 h-4" />;
    default:
      return <Clock className="w-4 h-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "order":
      return "bg-blue-100 text-blue-800";
    case "payment":
      return "bg-green-100 text-green-800";
    case "shipment":
      return "bg-purple-100 text-purple-800";
    case "user":
      return "bg-indigo-100 text-indigo-800";
    case "system":
      return "bg-gray-100 text-gray-800";
    case "product":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "success":
      return "bg-green-100 text-green-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "failed":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "success":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "pending":
      return <Clock className="w-4 h-4 text-yellow-600" />;
    case "failed":
      return <AlertTriangle className="w-4 h-4 text-red-600" />;
    default:
      return <Clock className="w-4 h-4" />;
  }
};

export default function History() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState("10");

  const filteredHistory = historyData.filter((record) => {
    const matchesSearch = record.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.actor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === "all" || record.type === selectedType;
    const matchesStatus = selectedStatus === "all" || record.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const displayedHistory = filteredHistory.slice(0, parseInt(rowsPerPage));

  return (
    <div className="w-full">
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Activity History</h2>
            <p className="text-sm text-gray-500 mt-1">
              Track all system activities and transactions
            </p>
          </div>
        </div>

        <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-100">
          <TabsTrigger value="all">All History</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="shipments">Shipments</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[250px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search activity..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="order">Orders</SelectItem>
                    <SelectItem value="payment">Payments</SelectItem>
                    <SelectItem value="shipment">Shipments</SelectItem>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                    <SelectItem value="product">Products</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={rowsPerPage} onValueChange={setRowsPerPage}>
                  <SelectTrigger className="w-[130px]">
                    <SelectValue placeholder="Rows" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 rows</SelectItem>
                    <SelectItem value="10">10 rows</SelectItem>
                    <SelectItem value="20">20 rows</SelectItem>
                    <SelectItem value="50">50 rows</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {filteredHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Clock className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No activity found</p>
                <p className="text-gray-400 text-sm">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Action</TableHead>
                      <TableHead className="font-semibold">Type</TableHead>
                      <TableHead className="font-semibold">Actor</TableHead>
                      <TableHead className="font-semibold">Timestamp</TableHead>
                      <TableHead className="font-semibold">Description</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedHistory.map((record) => (
                      <TableRow key={record.id} className="border-b hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-900">
                          {record.action}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg ${getTypeColor(record.type)}`}>
                              {getTypeIcon(record.type)}
                            </div>
                            <span className="text-sm capitalize">{record.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-700">{record.actor}</TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {record.timestamp}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600 max-w-xs">
                          {record.description}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(record.status)}
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                              {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t pt-4">
              <p className="text-sm text-gray-600">
                Showing {displayedHistory.length} of {filteredHistory.length} activities
              </p>
              <Button variant="outline" disabled>
                Load More
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Order-related activities will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Payment-related activities will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="shipments" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Shipment-related activities will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">System-related activities will be displayed here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
