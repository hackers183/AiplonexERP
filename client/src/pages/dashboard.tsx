import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useEffect } from "react";
import StatsCard from "@/components/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, ExternalLink, BarChart3, DollarSign, Users, ClipboardList } from "lucide-react";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    retry: false,
  });

  const { data: projects, isLoading: projectsLoading } = useQuery({
    queryKey: ["/api/projects"],
    retry: false,
  });

  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ["/api/tasks"],
    retry: false,
  });

  if (isLoading || statsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center animate-fade-in">
          <div className="w-12 h-12 bg-gradient-aiplonex rounded-2xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-6 shadow-modern-lg">
            A
          </div>
          <div className="shimmer w-32 h-4 bg-muted rounded-full mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const recentProjects = projects?.slice(0, 3) || [];
  const pendingTasks = tasks?.filter(task => task.status === "todo" || task.status === "in_progress").slice(0, 5) || [];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent sm:text-4xl sm:truncate">
            Dashboard
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Welcome back! Here's what's happening at Aiplonex today.
          </p>
        </div>
        <div className="mt-6 flex space-x-3 md:mt-0 md:ml-4">
          <Button variant="outline" className="border-border hover:bg-accent">
            <ExternalLink className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button className="bg-gradient-aiplonex hover:opacity-90 text-white shadow-modern">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Projects"
          value={stats?.activeProjects?.toString() || "0"}
          change="+12%"
          changeType="positive"
          icon={BarChart3}
          iconColor="text-primary"
          iconBg="bg-primary/10"
          className="animate-fade-in"
          style={{ animationDelay: '100ms' }}
        />
        <StatsCard
          title="Revenue"
          value={`$${Number(stats?.totalRevenue || 0).toLocaleString()}`}
          change="+8.2%"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-chart-2"
          iconBg="bg-chart-2/10"
          className="animate-fade-in"
          style={{ animationDelay: '200ms' }}
        />
        <StatsCard
          title="Total Clients"
          value={stats?.totalClients?.toString() || "0"}
          change="+4.8%"
          changeType="positive"
          icon={Users}
          iconColor="text-chart-4"
          iconBg="bg-chart-4/10"
          className="animate-fade-in"
          style={{ animationDelay: '300ms' }}
        />
        <StatsCard
          title="Pending Tasks"
          value={stats?.pendingTasks?.toString() || "0"}
          change="-2.1%"
          changeType="negative"
          icon={ClipboardList}
          iconColor="text-chart-5"
          iconBg="bg-chart-5/10"
          className="animate-fade-in"
          style={{ animationDelay: '400ms' }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Recent Projects */}
        <Card className="glass shadow-modern animate-fade-in" style={{ animationDelay: '500ms' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">Recent Projects</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary hover:bg-accent">
              View all
            </Button>
          </CardHeader>
          <CardContent>
            {projectsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="h-8 w-8 bg-slate-200 rounded-md"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : recentProjects.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <BarChart3 className="mx-auto h-8 w-8 mb-2 text-slate-400" />
                <p>No projects yet</p>
                <Button variant="outline" size="sm" className="mt-2">
                  Create your first project
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {recentProjects.map((project: any) => (
                  <div key={project.id} className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 rounded-md bg-gradient-aiplonex flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {project.name?.charAt(0)?.toUpperCase() || "P"}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {project.name}
                      </p>
                      <p className="text-sm text-slate-500 truncate">
                        {project.description || "No description"}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <Badge 
                        variant={project.status === "active" ? "default" : "secondary"}
                        className={
                          project.status === "active" 
                            ? "bg-green-100 text-green-800" 
                            : project.status === "planning"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Pending Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            {tasksLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="h-2 w-2 bg-slate-200 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                      <div className="h-3 w-12 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : pendingTasks.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <ClipboardList className="mx-auto h-8 w-8 mb-2 text-slate-400" />
                <p>No pending tasks</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingTasks.map((task: any) => (
                  <div key={task.id} className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className={`w-2 h-2 rounded-full ${
                        task.priority === "high" ? "bg-red-500" : 
                        task.priority === "medium" ? "bg-yellow-500" : "bg-green-500"
                      }`}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {task.title}
                      </p>
                      <p className="text-sm text-slate-500">
                        {task.status === "todo" ? "To Do" : "In Progress"}
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-sm text-slate-500">
                      {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-auto p-4 text-left justify-start"
              onClick={() => window.location.href = "/projects"}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center mr-3">
                  <Plus className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Create New Project</p>
                  <p className="text-sm text-slate-500">Start a new AI project</p>
                </div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto p-4 text-left justify-start"
              onClick={() => window.location.href = "/clients"}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-accent/10 rounded-md flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium">Add New Client</p>
                  <p className="text-sm text-slate-500">Register a new client</p>
                </div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto p-4 text-left justify-start"
              onClick={() => window.location.href = "/invoices"}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-secondary/10 rounded-md flex items-center justify-center mr-3">
                  <DollarSign className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Generate Invoice</p>
                  <p className="text-sm text-slate-500">Create a new invoice</p>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
