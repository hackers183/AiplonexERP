import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, BarChart3, FileText, Brain, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-aiplonex rounded-lg flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              <span className="ml-3 text-xl font-semibold text-slate-900">Aiplonex</span>
            </div>
            <Button 
              onClick={() => window.location.href = "/api/login"}
              className="bg-primary hover:bg-blue-700"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            AI-Powered ERP for <br />
            <span className="bg-gradient-aiplonex bg-clip-text text-transparent">Modern Agencies</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            Streamline your AI agency operations with our comprehensive ERP system. 
            Manage projects, clients, invoices, and teams all in one intelligent platform.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            className="bg-primary hover:bg-blue-700 text-lg px-8 py-3"
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Everything you need to manage your AI agency
            </h2>
            <p className="text-lg text-slate-600">
              Powerful features designed specifically for AI and technology agencies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Project Management</CardTitle>
                <CardDescription>
                  Track AI projects from ideation to deployment with advanced task management and milestone tracking.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Client Management</CardTitle>
                <CardDescription>
                  Maintain detailed client profiles, communication history, and project relationships in one place.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Invoice & Finance</CardTitle>
                <CardDescription>
                  Generate professional invoices, track payments, and manage your agency's financial health.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <CardTitle>Employee Management</CardTitle>
                <CardDescription>
                  Manage your team's skills, assignments, and performance with comprehensive HR tools.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-amber-600" />
                </div>
                <CardTitle>AI Automations</CardTitle>
                <CardDescription>
                  Leverage AI to automate routine tasks, generate insights, and optimize your workflows.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-violet-600" />
                </div>
                <CardTitle>Real-time Updates</CardTitle>
                <CardDescription>
                  Stay informed with instant notifications and real-time collaboration features.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to transform your agency?
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Join leading AI agencies who trust Aiplonex to manage their operations.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = "/api/login"}
            className="bg-primary hover:bg-blue-700 text-lg px-8 py-3"
          >
            Start Your Free Trial
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-aiplonex rounded-lg flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              <span className="ml-3 text-xl font-semibold text-slate-900">Aiplonex</span>
            </div>
          </div>
          <p className="text-center text-slate-500 mt-4">
            © 2024 Aiplonex. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
