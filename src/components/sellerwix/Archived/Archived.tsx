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
  Store,
  ShoppingCart,
  Archive,
  Calendar,
  Search,
  Filter,
  RotateCcw,
} from "lucide-react";

interface ArchivedItem {
  id: string;
  name: string;
  type: "product" | "order" | "store" | "customer";
  archivedDate: string;
  archivedBy: string;
  reason: string;
  originalStatus: string;
  data: string;
}

const archivedData: ArchivedItem[] = [
  {
    id: "ARC001",
    name: "Vintage T-Shirt Collection",
    type: "product",
    archivedDate: "2026-03-25",
    archivedBy: "Nguyễn Văn A",
    reason: "Out of stock - No restock planned",
    originalStatus: "Active",
    data: "SKU: VTS-2024-001",
  },
  {
    id: "ARC002",
    name: "Order #ORD-2026-5100",
    type: "order",
    archivedDate: "2026-03-20",
    archivedBy: "System",
    reason: "Completed & Delivered",
    originalStatus: "Delivered",
    data: "Total: $125.50",
  },
  {
    id: "ARC003",
    name: "Seasonal Store - Summer Collection",
    type: "store",
    archivedDate: "2026-03-18",
    archivedBy: "Trần Văn B",
    reason: "Season ended",
    originalStatus: "Active",
    data: "Platform: Shopify",
  },
  {
    id: "ARC004",
    name: "Winter Boots Limited Edition",
    type: "product",
    archivedDate: "2026-03-15",
    archivedBy: "Lê Thị C",
    reason: "Discontinued product",
    originalStatus: "Active",
    data: "SKU: WBL-2024-045",
  },
  {
    id: "ARC005",
    name: "Customer - Ngô Văn X",
    type: "customer",
    archivedDate: "2026-03-12",
    archivedBy: "System",
    reason: "Account deactivated by user",
    originalStatus: "Active",
    data: "Email: ngovan.x@email.com",
  },
  {
    id: "ARC006",
    name: "Order #ORD-2026-4999",
    type: "order",
    archivedDate: "2026-03-10",
    archivedBy: "System",
    reason: "Cancelled & Refunded",
    originalStatus: "Cancelled",
    data: "Total: $89.99",
  },
  {
    id: "ARC007",
    name: "Clearance Sale - 50% Off",
    type: "product",
    archivedDate: "2026-03-08",
    archivedBy: "Phạm Thị D",
    reason: "Campaign ended",
    originalStatus: "Active",
    data: "SKU: CLR-2024-120",
  },
  {
    id: "ARC008",
    name: "B2B Wholesale Store",
    type: "store",
    archivedDate: "2026-03-05",
    archivedBy: "Admin",
    reason: "Partner contract expired",
    originalStatus: "Inactive",
    data: "Platform: WooCommerce",
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case "product":
      return <Package className="w-4 h-4" />;
    case "order":
      return <ShoppingCart className="w-4 h-4" />;
    case "store":
      return <Store className="w-4 h-4" />;
    case "customer":
      return <ShoppingCart className="w-4 h-4" />;
    default:
      return <Archive className="w-4 h-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "product":
      return "bg-blue-100 text-blue-800";
    case "order":
      return "bg-purple-100 text-purple-800";
    case "store":
      return "bg-green-100 text-green-800";
    case "customer":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getReasonColor = (reason: string) => {
  if (reason.toLowerCase().includes("discontinued") || reason.toLowerCase().includes("expired"))
    return "bg-red-100 text-red-800";
  if (reason.toLowerCase().includes("completed") || reason.toLowerCase().includes("delivered"))
    return "bg-green-100 text-green-800";
  if (reason.toLowerCase().includes("cancelled"))
    return "bg-red-100 text-red-800";
  return "bg-gray-100 text-gray-800";
};

export default function Archived() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState("10");

  const filteredArchived = archivedData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.archivedBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === "all" || item.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  const displayedArchived = filteredArchived.slice(0, parseInt(rowsPerPage));

  return (
    <div className="w-full">
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Archived Items</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage and restore archived products, orders, stores, and customers
            </p>
          </div>
        </div>

        <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-100">
          <TabsTrigger value="all">All Items</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="stores">Stores</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[250px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search archived items..."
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
                    <SelectItem value="product">Products</SelectItem>
                    <SelectItem value="order">Orders</SelectItem>
                    <SelectItem value="store">Stores</SelectItem>
                    <SelectItem value="customer">Customers</SelectItem>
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

            {filteredArchived.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Archive className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No archived items found</p>
                <p className="text-gray-400 text-sm">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Item Name</TableHead>
                      <TableHead className="font-semibold">Type</TableHead>
                      <TableHead className="font-semibold">Archived Date</TableHead>
                      <TableHead className="font-semibold">Archived By</TableHead>
                      <TableHead className="font-semibold">Reason</TableHead>
                      <TableHead className="font-semibold">Data</TableHead>
                      <TableHead className="font-semibold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedArchived.map((item) => (
                      <TableRow key={item.id} className="border-b hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-900">
                          {item.name}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
                              {getTypeIcon(item.type)}
                            </div>
                            <span className="text-sm capitalize">{item.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {item.archivedDate}
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-700">{item.archivedBy}</TableCell>
                        <TableCell>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getReasonColor(item.reason)}`}>
                            {item.reason}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {item.data}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                          >
                            <RotateCcw className="w-4 h-4 mr-1" />
                            Restore
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t pt-4">
              <p className="text-sm text-gray-600">
                Showing {displayedArchived.length} of {filteredArchived.length} items
              </p>
              <Button variant="outline" disabled>
                Load More
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Archived products will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Archived orders will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="stores" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Archived stores will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Archived customers will be displayed here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
