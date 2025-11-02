import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Brain, Database, ArrowRight, Shield, Users, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-forest.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">FRA-DARPAN</h1>
              <p className="text-xs text-muted-foreground">Forest Rights Atlas & Decision Support</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/auth?signup=true">
              <Button className="bg-gradient-accent text-accent-foreground hover:opacity-90 transition-opacity shadow-md">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Forest landscape" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <span className="text-sm font-medium text-accent-glow flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Government of India Initiative
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Digital Forest Rights Management System
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Empowering FRA beneficiaries through AI-powered decision support, interactive GIS mapping, 
              and seamless digitization of forest rights records across India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/auth?signup=true">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-glow shadow-glow transition-all">
                  Start Digital Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-background/10 text-primary-foreground border-primary-foreground/30 hover:bg-background/20">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive FRA Management Platform
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Integrated tools for digitization, visualization, analytics, and AI-driven scheme recommendations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Link to="/webgis" className="block">
              <div className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-glow transition-all border border-border hover:border-primary/30 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Interactive WebGIS Portal</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Visualize FRA plot boundaries, beneficiary data, and land resources on an intuitive map interface 
                  with advanced filtering capabilities.
                </p>
              </div>
            </Link>

            {/* Feature 2 */}
            <Link to="/dss/BEN001" className="block">
              <div className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-glow transition-all border border-border hover:border-primary/30 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Brain className="w-8 h-8 text-accent-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">AI Decision Support System</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Machine learning models analyze satellite imagery and socio-economic data to recommend 
                  relevant government schemes for beneficiaries.
                </p>
              </div>
            </Link>

            {/* Feature 3 */}
            <Link to="/beneficiary-upload" className="block">
              <div className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-glow transition-all border border-border hover:border-primary/30 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Database className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Digital Records Management</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Seamlessly upload, validate, and manage beneficiary data with Excel/CSV support, 
                  shapefile integration, and automated reconciliation.
                </p>
              </div>
            </Link>

            {/* Feature 4 */}
            <Link to="/dashboard" className="block">
              <div className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-glow transition-all border border-border hover:border-primary/30 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-8 h-8 text-accent-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Advanced Analytics Dashboard</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Multi-level filtering by village, taluk, and district with real-time visualizations 
                  and comprehensive reporting capabilities.
                </p>
              </div>
            </Link>

            {/* Feature 5 */}
            <Link to="/auth" className="block">
              <div className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-glow transition-all border border-border hover:border-primary/30 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Secure Authentication</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Role-based access control for Super Admins, State Officers, District Officers, 
                  and FRA Officers with encrypted data protection.
                </p>
              </div>
            </Link>

            {/* Feature 6 */}
            <Link to="/dashboard" className="block">
              <div className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-glow transition-all border border-border hover:border-primary/30 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-accent-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Beneficiary Empowerment</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Automated SMS/Email notifications for scheme eligibility, enrollment updates, 
                  and personalized recommendations for welfare improvement.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">100K+</div>
              <div className="text-primary-foreground/80">Beneficiaries Digitized</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">5000+</div>
              <div className="text-primary-foreground/80">Villages Covered</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">50K+</div>
              <div className="text-primary-foreground/80">Hectares Mapped</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">95%</div>
              <div className="text-primary-foreground/80">Processing Accuracy</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-accent rounded-3xl p-12 md:p-16 text-center shadow-glow">
            <h3 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-6">
              Ready to Transform FRA Management?
            </h3>
            <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of FRA officers using AI-powered tools to serve forest rights beneficiaries better.
            </p>
            <Link to="/auth?signup=true">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 shadow-lg">
                Create Account
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">FRA-DARPAN</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Digital Forest Rights Act Management & Decision Support Platform
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-4">Platform</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">User Guide</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Training</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2025 FRA-DARPAN. Government of India Initiative. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
