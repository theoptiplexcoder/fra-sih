import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Send, RefreshCw, Filter, Download, MessageSquare, Phone, Bell, CheckCircle, XCircle, Clock } from "lucide-react";
import { mockNotifications, languages, type Language, generateNotification } from "@/data/notificationTemplates";
import { toast } from "sonner";

const NotificationCenter = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterChannel, setFilterChannel] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNotification, setSelectedNotification] = useState<any>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Sent':
      case 'Delivered':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'Pending':
        return <Clock className="h-4 w-4 text-orange-600" />;
      default:
        return null;
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'SMS':
        return <Phone className="h-4 w-4" />;
      case 'WhatsApp':
        return <MessageSquare className="h-4 w-4" />;
      case 'In-App':
        return <Bell className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const handleResend = (notification: any) => {
    const updatedNotification = {
      ...notification,
      status: 'Sent',
      timestamp: new Date()
    };
    
    const index = notifications.findIndex(n => n.id === notification.id);
    const newNotifications = [...notifications];
    newNotifications[index] = updatedNotification;
    setNotifications(newNotifications);
    
    toast.success(`Notification resent to ${notification.beneficiaryName}`, {
      description: `Sent via ${notification.channel}`
    });
  };

  const filteredNotifications = notifications.filter(notif => {
    const matchesStatus = filterStatus === "all" || notif.status === filterStatus;
    const matchesChannel = filterChannel === "all" || notif.channel === filterChannel;
    const matchesSearch = notif.beneficiaryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notif.scheme.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notif.mobile.includes(searchQuery);
    return matchesStatus && matchesChannel && matchesSearch;
  });

  const stats = {
    total: notifications.length,
    sent: notifications.filter(n => n.status === 'Sent' || n.status === 'Delivered').length,
    failed: notifications.filter(n => n.status === 'Failed').length,
    pending: notifications.filter(n => n.status === 'Pending').length
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-xl font-bold">Notification Center</h1>
          <div className="w-32"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Sent/Delivered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.sent}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Failed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.failed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{stats.pending}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Actions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Notification Management</CardTitle>
            <CardDescription>View, filter, and manage all beneficiary notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <Input
                placeholder="Search by name, scheme, or mobile..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="md:w-80"
              />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Sent">Sent</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                  <SelectItem value="Failed">Failed</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterChannel} onValueChange={setFilterChannel}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="Filter by Channel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Channels</SelectItem>
                  <SelectItem value="SMS">SMS</SelectItem>
                  <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  <SelectItem value="In-App">In-App</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="md:ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Beneficiary</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Scheme</TableHead>
                  <TableHead>Language</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredNotifications.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No notifications found. Beneficiaries will appear here when they apply for schemes.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredNotifications.map((notification) => (
                    <TableRow key={notification.id}>
                      <TableCell className="font-medium">{notification.beneficiaryName}</TableCell>
                      <TableCell>{notification.mobile}</TableCell>
                      <TableCell className="max-w-xs truncate">{notification.scheme}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{languages[notification.language]}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getChannelIcon(notification.channel)}
                          <span>{notification.channel}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(notification.status)}
                          <Badge variant={
                            notification.status === 'Failed' ? 'destructive' : 
                            notification.status === 'Pending' ? 'secondary' : 
                            'default'
                          }>
                            {notification.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(notification.timestamp).toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedNotification(notification)}
                              >
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Notification Details</DialogTitle>
                                <DialogDescription>
                                  Full notification message sent to {selectedNotification?.beneficiaryName}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label>Language</Label>
                                  <p className="text-sm">{selectedNotification && languages[selectedNotification.language]}</p>
                                </div>
                                <div>
                                  <Label>Message Content</Label>
                                  <Textarea
                                    value={selectedNotification?.message || ''}
                                    readOnly
                                    rows={12}
                                    className="font-mono text-sm"
                                  />
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleResend(notification)}
                            disabled={notification.status === 'Pending'}
                          >
                            <RefreshCw className="mr-1 h-3 w-3" />
                            Resend
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default NotificationCenter;
