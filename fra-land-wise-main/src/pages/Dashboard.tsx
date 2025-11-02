import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, 
  Users, 
  Database, 
  Brain, 
  BarChart3, 
  Upload, 
  FileText, 
  Bell,
  LogOut,
  Menu,
  Home
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  const stats = [
    { label: "Total Beneficiaries", value: "12,345", icon: Users, color: "text-primary" },
    { label: "Plots Mapped", value: "8,234", icon: MapPin, color: "text-accent" },
    { label: "Claims Pending", value: "156", icon: FileText, color: "text-orange-500" },
    { label: "Schemes Recommended", value: "2,341", icon: Brain, color: "text-blue-500" },
  ];

  const quickActions = [
    { 
      title: "Upload Beneficiary Data", 
      description: "Import CSV/Excel files with beneficiary information",
      icon: Upload,
      action: () => navigate("/beneficiary-upload")
    },
    { 
      title: "Upload Shapefiles", 
      description: "Import GIS shapefiles for plot boundaries",
      icon: Database,
      action: () => navigate("/shapefile-upload")
    },
    { 
      title: "View WebGIS Portal", 
      description: "Interactive map with all FRA plots and beneficiaries",
      icon: MapPin,
      action: () => navigate("/webgis")
    },
    { 
      title: "Analytics Dashboard", 
      description: "View statistics filtered by village, taluk, or district",
      icon: BarChart3,
      action: () => navigate("/dashboard")
    },
    { 
      title: "Decision Support System", 
      description: "AI-powered scheme recommendations for beneficiaries",
      icon: Brain,
      action: () => navigate("/dss/BEN001")
    },
    { 
      title: "Notifications", 
      description: "Send scheme alerts and updates to beneficiaries",
      icon: Bell,
      action: () => navigate("/notifications")
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Navigation */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">FRA-DARPAN</h1>
                <p className="text-xs text-muted-foreground">Officer Dashboard</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="border-l border-border h-8 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">John Doe</p>
                <p className="text-xs text-muted-foreground">FRA Officer</p>
              </div>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back, John!</h2>
          <p className="text-muted-foreground">Here's an overview of your FRA management activities</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="border-border hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-primary`}>
                    <stat.icon className={`h-6 w-6 text-primary-foreground`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Card 
                key={index} 
                className="border-border hover:shadow-glow hover:border-primary/30 transition-all cursor-pointer group"
                onClick={action.action}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <action.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <CardTitle className="text-lg">{action.title}</CardTitle>
                  <CardDescription>{action.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and actions in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Beneficiary data uploaded", time: "2 hours ago", icon: Upload },
                { action: "Shapefile processed successfully", time: "5 hours ago", icon: Database },
                { action: "DSS recommendations generated", time: "1 day ago", icon: Brain },
                { action: "New claims verified", time: "2 days ago", icon: FileText },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.action}</p>
                    <p className="text-sm text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
