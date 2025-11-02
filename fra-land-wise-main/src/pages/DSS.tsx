import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Sparkles, TrendingUp, Droplets, Leaf, Info, ExternalLink, Send } from "lucide-react";
import { sampleBeneficiaries } from "@/data/sampleBeneficiaries";
import { generateNotification, languages, mockNotifications, type Language } from "@/data/notificationTemplates";
import { toast } from "sonner";

const DSS = () => {
  const { beneficiaryId } = useParams();
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('english');
  const [isApplying, setIsApplying] = useState(false);
  
  const beneficiary = sampleBeneficiaries.find(b => b.id === beneficiaryId) || sampleBeneficiaries[0];

  const handleApplyNow = (scheme: any) => {
    setIsApplying(true);
    
    // Generate notification in selected language
    const message = generateNotification(
      beneficiary.name,
      scheme.name,
      scheme.reason,
      selectedLanguage
    );

    // Create notification record
    const notification = {
      id: `notif-${Date.now()}`,
      beneficiaryId: beneficiary.id,
      beneficiaryName: beneficiary.name,
      mobile: '9876543210', // Mock mobile number
      scheme: scheme.name,
      language: selectedLanguage,
      message: message,
      channel: 'SMS' as const,
      status: 'Sent' as const,
      timestamp: new Date(),
      reason: scheme.reason
    };

    // Store notification
    mockNotifications.push(notification);

    // Show success toast
    toast.success('Application Submitted!', {
      description: `Notification sent to ${beneficiary.name} in ${languages[selectedLanguage]}`,
      action: {
        label: 'View Notifications',
        onClick: () => navigate('/notifications')
      }
    });

    setIsApplying(false);
  };

  const handleMarkInterested = (scheme: any) => {
    toast.info('Marked as Interested', {
      description: `${scheme.name} added to your interested schemes list`
    });
  };

  // Mock land health data (simulating Planet SDK analysis)
  const landHealth = {
    ndvi: 0.68,
    savi: 0.52,
    waterIndex: 0.15,
    overallScore: 75,
    trend: "improving"
  };

  const schemes = [
    {
      name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      ministry: "Ministry of Agriculture & Farmers Welfare",
      eligibility: 95,
      benefits: "₹6,000/year direct income support",
      reason: "High vegetation health (NDVI: 0.68) + Land area 2.5 ha + Cultivation rights granted",
      category: "Agriculture",
      deadline: "Open enrollment",
      requirements: ["Aadhar-linked bank account", "Land ownership proof", "Area between 1-5 hectares"]
    },
    {
      name: "Jal Jeevan Mission",
      ministry: "Ministry of Jal Shakti",
      eligibility: 88,
      benefits: "Piped water supply to household",
      reason: "Moderate water stress detected (WI: 0.15) + Village lacks piped water coverage",
      category: "Water & Irrigation",
      deadline: "31 Dec 2025",
      requirements: ["Household ownership", "Connection fee payment", "Village enrollment"]
    },
    {
      name: "PM Krishi Sinchayee Yojana",
      ministry: "Ministry of Agriculture",
      eligibility: 82,
      benefits: "Subsidy for drip/sprinkler irrigation",
      reason: "Moderate SAVI (0.52) indicates irrigation potential + Similar beneficiaries enrolled",
      category: "Irrigation",
      deadline: "Ongoing",
      requirements: ["Minimum 1 hectare land", "Technical feasibility", "20% self-contribution"]
    },
    {
      name: "MGNREGA (Employment Guarantee)",
      ministry: "Ministry of Rural Development",
      eligibility: 90,
      benefits: "100 days guaranteed employment",
      reason: "Rural household + FRA beneficiary + Watershed development work available",
      category: "Livelihood",
      deadline: "Year-round",
      requirements: ["Job card", "Age 18+", "Willingness to do manual work"]
    },
    {
      name: "National Agroforestry Policy",
      ministry: "Ministry of Environment & Forests",
      eligibility: 78,
      benefits: "Support for tree plantation on farmland",
      reason: "Forest rights holder + Medium land area + Improving vegetation trend",
      category: "Forest & Environment",
      deadline: "31 Mar 2026",
      requirements: ["FRA rights holder", "Minimum 0.5 hectare", "Plantation plan"]
    }
  ];

  const getHealthColor = (score: number) => {
    if (score >= 70) return "text-green-600";
    if (score >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const getHealthLabel = (score: number) => {
    if (score >= 70) return "Healthy";
    if (score >= 40) return "Moderate";
    return "Poor";
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/webgis")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Map
          </Button>
          <h1 className="text-xl font-bold">Decision Support System</h1>
          <div className="w-32"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Beneficiary Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{beneficiary.name}</CardTitle>
                <CardDescription className="text-base mt-1">
                  {beneficiary.village}, {beneficiary.taluk}, {beneficiary.district}
                </CardDescription>
                <div className="flex gap-2 mt-2">
                  <Badge>Plot: {beneficiary.plotId}</Badge>
                  <Badge variant="outline">{beneficiary.areaHectares} hectares</Badge>
                </div>
              </div>
              <div className="flex gap-2 items-start">
                <div className="flex flex-col gap-2">
                  <Label className="text-xs text-muted-foreground">Notification Language</Label>
                  <Select value={selectedLanguage} onValueChange={(value) => setSelectedLanguage(value as Language)}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(languages).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="outline" onClick={() => navigate("/webgis")} className="mt-5">
                  View on Map
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Land Health Analysis */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-600" />
              Land Health Analysis
            </CardTitle>
            <CardDescription>
              Satellite imagery analysis from Planet SDK (Last updated: Nov 2025)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Overall Score */}
              <div className="col-span-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Overall Land Health Score</span>
                  <span className={`text-2xl font-bold ${getHealthColor(landHealth.overallScore)}`}>
                    {landHealth.overallScore}/100
                  </span>
                </div>
                <Progress value={landHealth.overallScore} className="h-3" />
                <p className="text-sm text-muted-foreground mt-2">
                  {getHealthLabel(landHealth.overallScore)} condition - {landHealth.trend}
                </p>
              </div>

              {/* NDVI */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium">NDVI (Vegetation Index)</span>
                  </div>
                  <span className="font-bold text-green-600">{landHealth.ndvi}</span>
                </div>
                <Progress value={landHealth.ndvi * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Dense vegetation detected - Excellent for agriculture
                </p>
              </div>

              {/* SAVI */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium">SAVI (Soil-Adjusted Index)</span>
                  </div>
                  <span className="font-bold text-yellow-600">{landHealth.savi}</span>
                </div>
                <Progress value={landHealth.savi * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Moderate soil exposure - Consider irrigation
                </p>
              </div>

              {/* Water Index */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">Water Index</span>
                  </div>
                  <span className="font-bold text-blue-600">{landHealth.waterIndex}</span>
                </div>
                <Progress value={landHealth.waterIndex * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Low water stress - Irrigation schemes recommended
                </p>
              </div>

              {/* Temporal Trend */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">6-Month Trend</span>
                  <Badge className="bg-green-500">↑ Improving</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Vegetation health has increased by 12% since May 2025
                </p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex gap-2">
                <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm text-blue-900 dark:text-blue-100">Key Insights</p>
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    Your land shows healthy vegetation cover with improving trend. Irrigation support could further enhance productivity. Consider water conservation and agroforestry schemes.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Eligibility Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Eligibility Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">{schemes.length}</p>
                <p className="text-sm text-muted-foreground">Schemes Recommended</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-600">{schemes.filter(s => s.eligibility >= 80).length}</p>
                <p className="text-sm text-muted-foreground">High Match</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">3</p>
                <p className="text-sm text-muted-foreground">Currently Enrolled</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-600">2</p>
                <p className="text-sm text-muted-foreground">Action Required</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommended Schemes */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Recommended Government Schemes
          </h2>

          {schemes.map((scheme, idx) => (
            <Card key={idx} className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{scheme.name}</CardTitle>
                    <CardDescription className="mt-1">{scheme.ministry}</CardDescription>
                    <Badge className="mt-2" variant="outline">{scheme.category}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{scheme.eligibility}%</div>
                    <p className="text-xs text-muted-foreground">Match Score</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Progress value={scheme.eligibility} className="h-2 mb-2" />
                </div>

                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-sm font-medium mb-1">AI Reasoning:</p>
                  <p className="text-sm text-muted-foreground">{scheme.reason}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium mb-1">Benefits</p>
                    <p className="text-sm text-muted-foreground">{scheme.benefits}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Application Deadline</p>
                    <p className="text-sm text-muted-foreground">{scheme.deadline}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Key Requirements</p>
                  <ul className="space-y-1">
                    {scheme.requirements.map((req, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="flex-1">
                        <Send className="mr-2 h-4 w-4" />
                        Apply Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Confirm Application</DialogTitle>
                        <DialogDescription>
                          A notification will be sent to {beneficiary.name} in {languages[selectedLanguage]} via SMS, WhatsApp, and In-App notification.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Scheme</Label>
                          <p className="text-sm font-medium">{scheme.name}</p>
                        </div>
                        <div>
                          <Label>Benefits</Label>
                          <p className="text-sm">{scheme.benefits}</p>
                        </div>
                        <div>
                          <Label>Language</Label>
                          <p className="text-sm">{languages[selectedLanguage]}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            className="flex-1" 
                            onClick={() => handleApplyNow(scheme)}
                            disabled={isApplying}
                          >
                            <Send className="mr-2 h-4 w-4" />
                            {isApplying ? 'Sending...' : 'Confirm & Send Notification'}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" onClick={() => handleMarkInterested(scheme)}>
                    Mark as Interested
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Similar Beneficiaries */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Community Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 border rounded-lg">
              <p className="text-sm">
                <span className="font-semibold">10 beneficiaries</span> similar to you have successfully enrolled in PM-KISAN
              </p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="text-sm">
                In <span className="font-semibold">{beneficiary.village}</span>, <span className="font-semibold">85%</span> of farmers are benefiting from Jal Jeevan Mission
              </p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="text-sm">
                <span className="font-semibold">Average benefit received:</span> ₹18,500/year across 3 schemes
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default DSS;
