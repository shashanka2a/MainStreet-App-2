'use client'

import { useState } from "react";
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  FileText, 
  Settings, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  ArrowLeft,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Mock data
  const kpis = [
    { title: 'Total Clients', value: '247', change: '+12%', icon: Users, color: 'blue' },
    { title: 'Upcoming Bookings', value: '18', change: '+5', icon: Calendar, color: 'green' },
    { title: 'Pending Invoices', value: '$3,420', change: '-8%', icon: DollarSign, color: 'yellow' },
    { title: 'This Month Revenue', value: '$12,480', change: '+23%', icon: TrendingUp, color: 'purple' }
  ];

  const recentBookings = [
    { id: 1, client: 'Sarah Johnson', service: 'Initial Consultation', date: '2024-12-30', time: '10:00 AM', status: 'confirmed' },
    { id: 2, client: 'Mike Chen', service: 'Follow-up Meeting', date: '2024-12-30', time: '2:00 PM', status: 'confirmed' },
    { id: 3, client: 'Emily Davis', service: 'Workshop Session', date: '2024-12-31', time: '9:00 AM', status: 'pending' },
    { id: 4, client: 'James Wilson', service: 'Initial Consultation', date: '2024-12-31', time: '3:30 PM', status: 'confirmed' }
  ];

  const clients = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah@email.com', phone: '(555) 123-4567', company: 'Johnson Consulting', bookings: 5, lastSeen: '2 days ago' },
    { id: 2, name: 'Mike Chen', email: 'mike@email.com', phone: '(555) 234-5678', company: 'Tech Solutions Inc', bookings: 3, lastSeen: '1 week ago' },
    { id: 3, name: 'Emily Davis', email: 'emily@email.com', phone: '(555) 345-6789', company: 'Davis Marketing', bookings: 8, lastSeen: '3 days ago' },
    { id: 4, name: 'James Wilson', email: 'james@email.com', phone: '(555) 456-7890', company: 'Wilson Law Firm', bookings: 2, lastSeen: '5 days ago' }
  ];

  const invoices = [
    { id: 'INV-001', client: 'Sarah Johnson', service: 'Initial Consultation', amount: '$150', status: 'paid', date: '2024-12-28' },
    { id: 'INV-002', client: 'Mike Chen', service: 'Workshop Session', amount: '$200', status: 'pending', date: '2024-12-29' },
    { id: 'INV-003', client: 'Emily Davis', service: 'Follow-up Meeting', amount: '$100', status: 'overdue', date: '2024-12-25' },
    { id: 'INV-004', client: 'James Wilson', service: 'Initial Consultation', amount: '$150', status: 'draft', date: '2024-12-30' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="hidden lg:flex w-64 bg-white border-r border-gray-200 flex-col">
        <div className="p-6 border-b border-gray-200">
          <Logo size="lg" className="cursor-pointer" />
        </div>
        
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-primary text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Button variant="ghost" className="w-full justify-start" onClick={() => onNavigate('landing')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Site
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <Logo size="lg" className="cursor-pointer" />
            <Button variant="ghost" onClick={() => onNavigate('landing')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          
          {/* Mobile Navigation */}
          <div className="mt-4 flex overflow-x-auto space-x-2 pb-2">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === item.id 
                    ? 'bg-primary text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-4 lg:p-8">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Booking
                </Button>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpis.map((kpi, index) => {
                  const getKpiColors = (color: string) => {
                    const colorMap = {
                      blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
                      green: { bg: 'bg-green-100', text: 'text-green-600' },
                      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
                      purple: { bg: 'bg-purple-100', text: 'text-purple-600' }
                    };
                    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
                  };
                  
                  const colors = getKpiColors(kpi.color);
                  
                  return (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                          <p className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</p>
                          <p className={`text-sm ${kpi.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                            {kpi.change} from last month
                          </p>
                        </div>
                        <div className={`p-3 rounded-full ${colors.bg} ml-4`}>
                          <kpi.icon className={`h-6 w-6 ${colors.text}`} />
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Bookings */}
                <div className="lg:col-span-2">
                  <Card className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-semibold">Recent Bookings</h2>
                      <Button variant="outline" size="sm" onClick={() => setActiveTab('bookings')}>
                        View All
                      </Button>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Client</TableHead>
                          <TableHead>Service</TableHead>
                          <TableHead>Date & Time</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentBookings.map((booking) => (
                          <TableRow key={booking.id}>
                            <TableCell>{booking.client}</TableCell>
                            <TableCell>{booking.service}</TableCell>
                            <TableCell>
                              {booking.date} at {booking.time}
                            </TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(booking.status)}>
                                {booking.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </div>

                {/* Calendar Widget */}
                <div>
                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-6">Today&apos;s Schedule</h2>
                    <div className="space-y-4">
                      <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                        <Clock className="h-4 w-4 text-blue-600 mr-3" />
                        <div>
                          <p className="font-medium">Sarah Johnson</p>
                          <p className="text-sm text-gray-600">10:00 AM - Initial Consultation</p>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-green-50 rounded-lg">
                        <Clock className="h-4 w-4 text-green-600 mr-3" />
                        <div>
                          <p className="font-medium">Mike Chen</p>
                          <p className="text-sm text-gray-600">2:00 PM - Follow-up Meeting</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full mt-4">
                        <Calendar className="h-4 w-4 mr-2" />
                        View Full Calendar
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* Bookings */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Booking
                </Button>
              </div>

              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search bookings..." className="pl-10" />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.client}</TableCell>
                        <TableCell>{booking.service}</TableCell>
                        <TableCell>{booking.date} at {booking.time}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          )}

          {/* Clients */}
          {activeTab === 'clients' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Client
                </Button>
              </div>

              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search clients..." className="pl-10" />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clients.map((client) => (
                  <Card key={client.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <Avatar className="h-12 w-12 mr-3">
                          <AvatarImage src="" />
                          <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{client.name}</h3>
                          <p className="text-sm text-gray-600">{client.company}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center text-gray-600">
                        <Mail className="h-4 w-4 mr-2" />
                        {client.email}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Phone className="h-4 w-4 mr-2" />
                        {client.phone}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-sm text-gray-600">{client.bookings} bookings</p>
                        <p className="text-sm text-gray-600">Last seen: {client.lastSeen}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Invoices */}
          {activeTab === 'invoices' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Invoice
                </Button>
              </div>

              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search invoices..." className="pl-10" />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice #</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-mono">{invoice.id}</TableCell>
                        <TableCell>{invoice.client}</TableCell>
                        <TableCell>{invoice.service}</TableCell>
                        <TableCell>{invoice.amount}</TableCell>
                        <TableCell>{invoice.date}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              Send
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
              
              <Tabs defaultValue="business" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="business">Business Info</TabsTrigger>
                  <TabsTrigger value="integrations">Integrations</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                  <TabsTrigger value="account">Account</TabsTrigger>
                </TabsList>
                
                <TabsContent value="business" className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Business Name</label>
                        <Input defaultValue="MainStreet Consulting" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Contact Email</label>
                        <Input defaultValue="contact@mainstreet.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone Number</label>
                        <Input defaultValue="(555) 123-4567" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Website</label>
                        <Input defaultValue="www.mainstreet.com" />
                      </div>
                    </div>
                    <Button className="mt-4">Save Changes</Button>
                  </Card>
                </TabsContent>
                
                <TabsContent value="integrations" className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Google Calendar Integration</h3>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Google Calendar</p>
                        <p className="text-sm text-gray-600">Sync appointments with your Google Calendar</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Stripe Payment Processing</h3>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Stripe</p>
                        <p className="text-sm text-gray-600">Process payments and generate invoices</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="notifications" className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">New Bookings</p>
                          <p className="text-sm text-gray-600">Get notified when clients book appointments</p>
                        </div>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Payment Received</p>
                          <p className="text-sm text-gray-600">Get notified when payments are processed</p>
                        </div>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="account" className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Account Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Current Plan</label>
                        <p className="text-lg font-semibold text-primary">Professional Plan</p>
                        <p className="text-sm text-gray-600">$29/month - Unlimited bookings and clients</p>
                      </div>
                      <div className="flex gap-4">
                        <Button variant="outline">Change Plan</Button>
                        <Button variant="outline">Billing History</Button>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}