import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Mail, FileText, Sparkles, X } from "lucide-react";
import { sampleBeneficiaries, Beneficiary } from "@/data/sampleBeneficiaries";

const WebGIS = () => {
  const navigate = useNavigate();
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);

  const getStatusColor = (status: string) => {
    const colors = {
      'Granted': 'bg-green-500',
      'Verified': 'bg-blue-500',
      'Under Verification': 'bg-orange-500',
      'Rejected': 'bg-red-500',
      'Pending Documents': 'bg-gray-500',
      'Claimed': 'bg-purple-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-xl font-bold">WebGIS Portal</h1>
          <div className="w-32"></div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Map Area */}
        <div className="flex-1 relative bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950">
          {/* Simulated Map */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">Interactive Map View</h3>
              <p className="text-muted-foreground mb-4">
                Click on beneficiary cards to view plot details
              </p>
            </div>
          </div>

          {/* Map Legend */}
          <Card className="absolute top-4 left-4 w-48">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Status Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-500"></div>
                <span>Granted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-blue-500"></div>
                <span>Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-orange-500"></div>
                <span>Under Verification</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gray-500"></div>
                <span>Pending</span>
              </div>
            </CardContent>
          </Card>

          {/* Plot Markers (Simulated) */}
          {sampleBeneficiaries.map((ben, idx) => (
            <button
              key={ben.id}
              onClick={() => setSelectedBeneficiary(ben)}
              className={`absolute ${getStatusColor(ben.status)} w-6 h-6 rounded-full border-2 border-white shadow-lg hover:scale-125 transition-transform cursor-pointer`}
              style={{
                left: `${30 + idx * 15}%`,
                top: `${40 + (idx % 2) * 20}%`
              }}
              title={ben.name}
            />
          ))}

          {/* Beneficiary Popup */}
          {selectedBeneficiary && (
            <Card className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] max-h-[600px] overflow-auto shadow-glow">
              <CardHeader className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2"
                  onClick={() => setSelectedBeneficiary(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{selectedBeneficiary.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{selectedBeneficiary.fatherName}</p>
                    <Badge className={`mt-2 ${getStatusColor(selectedBeneficiary.status)}`}>
                      {selectedBeneficiary.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="personal">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="personal">Personal</TabsTrigger>
                    <TabsTrigger value="land">Land</TabsTrigger>
                    <TabsTrigger value="documents">Docs</TabsTrigger>
                    <TabsTrigger value="schemes">Schemes</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="personal" className="space-y-3 mt-4">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Age & Gender</p>
                        <p className="font-medium">{selectedBeneficiary.age} yrs, {selectedBeneficiary.gender}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Category</p>
                        <p className="font-medium">{selectedBeneficiary.category}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Aadhar</p>
                        <p className="font-medium">{selectedBeneficiary.aadhar}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Mobile</p>
                        <p className="font-medium flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {selectedBeneficiary.mobile}
                        </p>
                      </div>
                      {selectedBeneficiary.email && (
                        <div className="col-span-2">
                          <p className="text-muted-foreground">Email</p>
                          <p className="font-medium flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {selectedBeneficiary.email}
                          </p>
                        </div>
                      )}
                      <div className="col-span-2">
                        <p className="text-muted-foreground">Address</p>
                        <p className="font-medium">{selectedBeneficiary.address}</p>
                        <p className="text-sm">{selectedBeneficiary.village}, {selectedBeneficiary.taluk}</p>
                        <p className="text-sm">{selectedBeneficiary.district}, {selectedBeneficiary.state}</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="land" className="space-y-3 mt-4">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Claim Number</p>
                        <p className="font-medium">{selectedBeneficiary.claimNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Claim Type</p>
                        <p className="font-medium">{selectedBeneficiary.claimType}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Plot ID</p>
                        <p className="font-medium">{selectedBeneficiary.plotId}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Survey Number</p>
                        <p className="font-medium">{selectedBeneficiary.surveyNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Area</p>
                        <p className="font-medium">{selectedBeneficiary.areaHectares} hectares</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Coordinates</p>
                        <p className="font-medium text-xs">{selectedBeneficiary.latitude}, {selectedBeneficiary.longitude}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-2">Rights Granted</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedBeneficiary.rights.habitation && <Badge variant="outline">Habitation</Badge>}
                        {selectedBeneficiary.rights.cultivation && <Badge variant="outline">Cultivation</Badge>}
                        {selectedBeneficiary.rights.grazing && <Badge variant="outline">Grazing</Badge>}
                        {selectedBeneficiary.rights.mfp && <Badge variant="outline">MFP Collection</Badge>}
                        {selectedBeneficiary.rights.fishing && <Badge variant="outline">Fishing</Badge>}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="documents" className="space-y-3 mt-4">
                    <div className="space-y-2">
                      {['FRA Claim Form.pdf', 'Aadhar Card.pdf', 'Land Certificate.pdf'].map((doc, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <div className="flex-1">
                            <p className="font-medium text-sm">{doc}</p>
                            <p className="text-xs text-muted-foreground">Uploaded on {selectedBeneficiary.claimDate}</p>
                          </div>
                          <Button variant="ghost" size="sm">View</Button>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="schemes" className="space-y-3 mt-4">
                    <div className="text-center py-4">
                      <Sparkles className="h-12 w-12 mx-auto mb-3 text-primary" />
                      <p className="font-medium mb-2">AI Scheme Recommendations Available</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        View personalized government scheme recommendations
                      </p>
                      <Button 
                        onClick={() => navigate(`/dss/${selectedBeneficiary.id}`)}
                        className="gap-2"
                      >
                        <Sparkles className="h-4 w-4" />
                        View DSS Recommendations
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Beneficiary List Sidebar */}
        <div className="w-80 border-l bg-card overflow-y-auto">
          <div className="p-4 border-b">
            <h3 className="font-semibold">Beneficiaries ({sampleBeneficiaries.length})</h3>
          </div>
          <div className="p-2 space-y-2">
            {sampleBeneficiaries.map((ben) => (
              <Card 
                key={ben.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedBeneficiary(ben)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium">{ben.name}</p>
                      <p className="text-xs text-muted-foreground">{ben.village}</p>
                    </div>
                    <Badge className={`${getStatusColor(ben.status)} text-xs`}>
                      {ben.status.split(' ')[0]}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <p>Plot: {ben.plotId} • {ben.areaHectares} ha</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebGIS;
