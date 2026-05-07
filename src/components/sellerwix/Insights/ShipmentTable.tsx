import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ShipmentItem {
  id: number;
  orderName: string;
  tracking: string;
  status: "In Transit" | "Delayed" | "Delivered" | "Pending";
  customer: string;
  lastEvent: string;
  trackingDate: string;
  orderDate: string;
}

export const ShipmentTable: React.FC = () => {
  const tabs = ["All", "Late Shipment", "Outdate", "Undelivered", "Alerts"];
  const [activeTab, setActiveTab] = React.useState("All");

  const mockShipments: ShipmentItem[] = [];

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "In Transit":
        return "bg-blue-100 text-blue-800";
      case "Delayed":
        return "bg-blue-100 text-blue-800";
      case "Pending":
        return "bg-slate-100 text-slate-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Shipments Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            {tabs.map((tab) => (
              <TabsTrigger key={tab} value={tab}>
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab} value={tab}>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order Name</TableHead>
                      <TableHead>Tracking</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Last Event</TableHead>
                      <TableHead>Tracking Date</TableHead>
                      <TableHead>Order Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockShipments.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="h-24 text-center text-muted-foreground"
                        >
                          No shipments found for {tab}
                        </TableCell>
                      </TableRow>
                    ) : (
                      mockShipments.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">
                            {item.orderName}
                          </TableCell>
                          <TableCell>{item.tracking}</TableCell>
                          <TableCell>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                                item.status
                              )}`}
                            >
                              {item.status}
                            </span>
                          </TableCell>
                          <TableCell>{item.customer}</TableCell>
                          <TableCell>{item.lastEvent}</TableCell>
                          <TableCell>{item.trackingDate}</TableCell>
                          <TableCell>{item.orderDate}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};
