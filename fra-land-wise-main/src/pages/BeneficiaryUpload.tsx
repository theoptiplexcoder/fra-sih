import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Upload, Download, CheckCircle, AlertCircle, ArrowLeft, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BeneficiaryUpload = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadStatus('idle');
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      setUploading(false);
      setUploadStatus('success');
      toast({
        title: "Upload Successful",
        description: `${file.name} has been processed. 248 beneficiaries added to database.`,
      });
    }, 2000);
  };

  const downloadTemplate = () => {
    toast({
      title: "Template Downloaded",
      description: "Beneficiary data template has been downloaded.",
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-xl font-bold">Beneficiary Data Upload</h1>
          <div className="w-32"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5" />
              Upload Beneficiary Records
            </CardTitle>
            <CardDescription>
              Upload CSV or Excel files containing FRA beneficiary information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Template Download */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Download Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Get the standard template with all required fields
                  </p>
                </div>
                <Button variant="outline" onClick={downloadTemplate}>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>

            {/* File Upload Area */}
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileChange}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">
                  {file ? file.name : "Click to upload or drag and drop"}
                </p>
                <p className="text-sm text-muted-foreground">
                  CSV, XLSX, or XLS (max 50MB)
                </p>
              </label>
            </div>

            {/* Upload Status */}
            {uploadStatus === 'success' && (
              <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-700">Upload Successful</p>
                  <p className="text-sm text-green-600">248 beneficiaries validated and added</p>
                </div>
              </div>
            )}

            {uploadStatus === 'error' && (
              <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <div>
                  <p className="font-medium text-red-700">Validation Errors Found</p>
                  <p className="text-sm text-red-600">12 rows have errors. Download error report.</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={handleUpload} 
                disabled={!file || uploading}
                className="flex-1"
              >
                {uploading ? "Uploading..." : "Upload & Validate"}
              </Button>
              {uploadStatus === 'success' && (
                <Button variant="outline" onClick={() => navigate("/webgis")}>
                  View on Map
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Required Fields</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Personal Information</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Full Name</li>
                  <li>• Father/Husband Name</li>
                  <li>• Age, Gender, Category</li>
                  <li>• Aadhar Number</li>
                  <li>• Mobile Number</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Land Details</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Plot ID</li>
                  <li>• Survey Number</li>
                  <li>• Area (Hectares)</li>
                  <li>• GPS Coordinates</li>
                  <li>• Village, Taluk, District</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default BeneficiaryUpload;
