import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { 
  Home, 
  FolderOpen, 
  Users, 
  FileText, 
  UserCheck, 
  Brain,
  Shield,
  X,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Invoices", href: "/invoices", icon: FileText },
  { name: "Employees", href: "/employees", icon: UserCheck },
  { name: "AI Automations", href: "/automations", icon: Brain },
];

const adminNavigation = [
  { name: "Admin Panel", href: "/admin", icon: Shield, roles: ["founder", "admin"] },
];

function SidebarContent() {
  const [location] = useLocation();
  const { user } = useAuth();

  return (
    <div className="flex flex-col flex-grow bg-sidebar/95 backdrop-blur-xl border-r border-sidebar-border pt-6 pb-4 overflow-y-auto animate-slide-in">
      {/* Logo */}
      <div className="flex items-center flex-shrink-0 px-6 mb-2">
        <div className="flex items-center group">
          <div className="w-10 h-10 bg-gradient-aiplonex rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-modern group-hover:shadow-modern-lg transition-all duration-300 group-hover:scale-105">
            A
          </div>
          <span className="ml-3 text-xl font-bold bg-gradient-to-r from-sidebar-foreground to-sidebar-foreground/80 bg-clip-text text-transparent">Aiplonex</span>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="mt-6 flex-1 px-4 space-y-2">
        {navigation.map((item, index) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <a
                className={cn(
                  "group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:scale-[1.02]",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-modern"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                )}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: "slideIn 0.4s ease-out"
                }}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive
                      ? "text-sidebar-primary-foreground"
                      : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground/80"
                  )}
                />
                {item.name}
              </a>
            </Link>
          );
        })}

        {/* Admin Navigation */}
        {user && (user.role === "founder" || user.role === "admin") && (
          <div className="pt-8 mt-8 border-t border-sidebar-border/50">
            <div className="px-4 pb-3">
              <h3 className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider">
                Administration
              </h3>
            </div>
            {adminNavigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={cn(
                      "group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:scale-[1.02]",
                      isActive
                        ? "bg-destructive text-destructive-foreground shadow-modern"
                        : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-destructive/10"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                        isActive
                          ? "text-destructive-foreground"
                          : "text-destructive/70 group-hover:text-destructive"
                      )}
                    />
                    {item.name}
                  </a>
                </Link>
              );
            })}
          </div>
        )}
      </nav>
      
      {/* Theme Toggle */}
      <div className="px-4 pb-2">
        <div className="flex items-center justify-center">
          <ThemeToggle />
        </div>
      </div>
      
      {/* User Profile */}
      <div className="flex-shrink-0 flex border-t border-sidebar-border/50 p-4 mt-auto">
        <div className="flex items-center w-full glass rounded-xl p-3">
          <div className="relative">
            <img
              className="inline-block h-10 w-10 rounded-xl object-cover ring-2 ring-sidebar-primary/20"
              src={user?.profileImageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent((user?.firstName || '') + '+' + (user?.lastName || ''))}&background=e11d48&color=fff&format=svg&bold=true&size=40`}
              alt="User avatar"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-sidebar rounded-full"></div>
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-semibold text-sidebar-foreground truncate">
              {user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user?.email?.split('@')[0] || "User"
              }
            </p>
            <p className="text-xs font-medium text-sidebar-foreground/60 capitalize">
              {user?.role === "founder" ? "Founder" : 
               user?.role === "admin" ? "Admin" : 
               user?.role === "manager" ? "Manager" : "Employee"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.location.href = "/api/logout"}
            className="text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 h-8 w-8 rounded-lg shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
