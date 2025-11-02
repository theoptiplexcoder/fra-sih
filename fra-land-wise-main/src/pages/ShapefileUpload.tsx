import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Upload, CheckCircle, AlertCircle, ArrowLeft, Map } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ShapefileUpload = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [matchStats, setMatchStats] = useState({ matched: 0, unmatched: 0, total: 0 });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadStatus('idle');
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    
    // Simulate shapefile processing
    setTimeout(() => {
      setUploading(false);
      setUploadStatus('success');
      setMatchStats({ matched: 242, unmatched: 6, total: 248 });
      toast({
        title: "Shapefile Processed",
        description: "Plot boundaries have been matched with beneficiary data.",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-xl font-bold">Shapefile Upload</h1>
          <div className="w-32"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="h-5 w-5" />
              Upload GIS Shapefiles
            </CardTitle>
            <CardDescription>
              Upload shapefile bundles (.zip) containing plot boundaries
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* File Upload Area */}
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                id="shapefile-upload"
                className="hidden"
                accept=".zip,.shp"
                onChange={handleFileChange}
              />
              <label htmlFor="shapefile-upload" className="cursor-pointer">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">
                  {file ? file.name : "Click to upload shapefile bundle"}
                </p>
                <p className="text-sm text-muted-foreground">
                  ZIP file containing .shp, .shx, .dbf, .prj (max 500MB)
                </p>
              </label>
            </div>

            {/* Processing Status */}
            {uploading && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Validating geometry...</span>
                  <span className="text-muted-foreground">40%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '40%' }}></div>
                </div>
              </div>
            )}

            {/* Upload Success */}
            {uploadStatus === 'success' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-700">Shapefile Processed Successfully</p>
                    <p className="text-sm text-green-600">Plot boundaries validated and stored</p>
                  </div>
                </div>

                {/* Matching Statistics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Data Matching Report</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-green-600">{matchStats.matched}</p>
                        <p className="text-sm text-muted-foreground">Matched Plots</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-orange-600">{matchStats.unmatched}</p>
                        <p className="text-sm text-muted-foreground">Unmatched</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{matchStats.total}</p>
                        <p className="text-sm text-muted-foreground">Total Records</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={handleUpload} 
                disabled={!file || uploading}
                className="flex-1"
              >
                {uploading ? "Processing..." : "Process Shapefile"}
              </Button>
              {uploadStatus === 'success' && (
                <Button variant="outline" onClick={() => navigate("/webgis")}>
                  View on Map
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Requirements */}
        <Card>
          <CardHeader>
            <CardTitle>Shapefile Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Required Files</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• .shp - Main shapefile with geometry</li>
                <li>• .shx - Shape index file</li>
                <li>• .dbf - Attribute database</li>
                <li>• .prj - Projection information (WGS84 preferred)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Required Attributes</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• plot_id - Must match beneficiary records</li>
                <li>• area_ha - Area in hectares</li>
                <li>• village_name - Village identification</li>
                <li>• survey_no - Survey/parcel number</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ShapefileUpload;
