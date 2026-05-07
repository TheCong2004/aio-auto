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
  User,
  Mail,
  Shield,
  Lock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter,
  Plus,
  MoreVertical,
} from "lucide-react";

interface UserData {
  id: string;
  fullName: string;
  email: string;
  role: "admin" | "manager" | "staff" | "viewer";
  status: "active" | "inactive" | "suspended";
  department: string;
  permissions: number;
  lastLogin: string;
  joinDate: string;
  phone: string;
}

const userData: UserData[] = [
  {
    id: "USR001",
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@sellerwix.com",
    role: "admin",
    status: "active",
    department: "Management",
    permissions: 99,
    lastLogin: "2026-03-31 14:35",
    joinDate: "2025-01-15",
    phone: "+84 123 456 789",
  },
  {
    id: "USR002",
    fullName: "Trần Thị B",
    email: "tranthib@sellerwix.com",
    role: "manager",
    status: "active",
    department: "Sales",
    permissions: 75,
    lastLogin: "2026-03-31 12:10",
    joinDate: "2025-03-20",
    phone: "+84 234 567 890",
  },
  {
    id: "USR003",
    fullName: "Lê Văn C",
    email: "levanc@sellerwix.com",
    role: "staff",
    status: "active",
    department: "Warehouse",
    permissions: 45,
    lastLogin: "2026-03-31 10:45",
    joinDate: "2025-06-10",
    phone: "+84 345 678 901",
  },
  {
    id: "USR004",
    fullName: "Phạm Thị D",
    email: "phamthid@sellerwix.com",
    role: "manager",
    status: "active",
    department: "Customer Service",
    permissions: 70,
    lastLogin: "2026-03-30 16:20",
    joinDate: "2025-04-05",
    phone: "+84 456 789 012",
  },
  {
    id: "USR005",
    fullName: "Hoàng Văn E",
    email: "hoangvane@sellerwix.com",
    role: "staff",
    status: "inactive",
    department: "Finance",
    permissions: 50,
    lastLogin: "2026-03-15 09:30",
    joinDate: "2025-05-12",
    phone: "+84 567 890 123",
  },
  {
    id: "USR006",
    fullName: "Võ Thị F",
    email: "vothif@sellerwix.com",
    role: "viewer",
    status: "active",
    department: "Marketing",
    permissions: 20,
    lastLogin: "2026-03-31 11:00",
    joinDate: "2025-08-18",
    phone: "+84 678 901 234",
  },
  {
    id: "USR007",
    fullName: "Dương Văn G",
    email: "duongvang@sellerwix.com",
    role: "staff",
    status: "suspended",
    department: "IT Support",
    permissions: 40,
    lastLogin: "2026-02-28 14:15",
    joinDate: "2025-07-22",
    phone: "+84 789 012 345",
  },
  {
    id: "USR008",
    fullName: "Tô Thị H",
    email: "tothih@sellerwix.com",
    role: "manager",
    status: "active",
    department: "Operations",
    permissions: 80,
    lastLogin: "2026-03-31 13:25",
    joinDate: "2025-02-01",
    phone: "+84 890 123 456",
  },
];

const getRoleIcon = (role: string) => {
  switch (role) {
    case "admin":
      return <Shield className="w-4 h-4" />;
    case "manager":
      return <Lock className="w-4 h-4" />;
    case "staff":
      return <User className="w-4 h-4" />;
    case "viewer":
      return <Mail className="w-4 h-4" />;
    default:
      return <User className="w-4 h-4" />;
  }
};

const getRoleColor = (role: string) => {
  switch (role) {
    case "admin":
      return "bg-red-100 text-red-800";
    case "manager":
      return "bg-purple-100 text-purple-800";
    case "staff":
      return "bg-blue-100 text-blue-800";
    case "viewer":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800";
    case "inactive":
      return "bg-yellow-100 text-yellow-800";
    case "suspended":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "active":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "inactive":
      return <AlertCircle className="w-4 h-4 text-yellow-600" />;
    case "suspended":
      return <XCircle className="w-4 h-4 text-red-600" />;
    default:
      return <AlertCircle className="w-4 h-4" />;
  }
};

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState("10");

  const filteredUsers = userData.filter((user) => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = selectedRole === "all" || user.role === selectedRole;
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const displayedUsers = filteredUsers.slice(0, parseInt(rowsPerPage));

  return (
    <div className="w-full">
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage team members, roles, permissions, and access levels
            </p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-100">
          <TabsTrigger value="all">All Users</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
          <TabsTrigger value="suspended">Suspended</TabsTrigger>
          <TabsTrigger value="roles">By Roles</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[250px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search users by name, email..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-[150px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="staff">Staff</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[150px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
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

            {filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <User className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No users found</p>
                <p className="text-gray-400 text-sm">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Name</TableHead>
                      <TableHead className="font-semibold">Email</TableHead>
                      <TableHead className="font-semibold">Role</TableHead>
                      <TableHead className="font-semibold">Department</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Last Login</TableHead>
                      <TableHead className="font-semibold">Permissions</TableHead>
                      <TableHead className="font-semibold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedUsers.map((user) => (
                      <TableRow key={user.id} className="border-b hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-900">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
                              <User className="w-4 h-4 text-blue-600" />
                            </div>
                            {user.fullName}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            {user.email}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg ${getRoleColor(user.role)}`}>
                              {getRoleIcon(user.role)}
                            </div>
                            <span className="text-sm capitalize font-medium">{user.role}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-700">
                          {user.department}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(user.status)}
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                              {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {user.lastLogin}
                        </TableCell>
                        <TableCell className="text-sm font-medium text-gray-900">
                          <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-600"
                              style={{ width: `${user.permissions}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600">{user.permissions}%</span>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500 hover:text-gray-700"
                          >
                            <MoreVertical className="w-4 h-4" />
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
                Showing {displayedUsers.length} of {filteredUsers.length} users
              </p>
              <Button variant="outline" disabled>
                Load More
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Active users list will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="inactive" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Inactive users list will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="suspended" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Suspended users list will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-4">
          <Card className="p-6">
            <p className="text-gray-500">Users filtered by roles will be displayed here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
