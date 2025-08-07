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
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";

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
    <div className="flex flex-col flex-grow bg-white border-r border-slate-200 pt-5 pb-4 overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center flex-shrink-0 px-4">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gradient-aiplonex rounded-lg flex items-center justify-center text-white font-bold text-sm">
            A
          </div>
          <span className="ml-3 text-xl font-semibold text-slate-900">Aiplonex</span>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="mt-8 flex-1 px-2 space-y-1">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <a
                className={cn(
                  "group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-primary text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0",
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-500"
                  )}
                />
                {item.name}
              </a>
            </Link>
          );
        })}

        {/* Admin Navigation */}
        {user && (user.role === "founder" || user.role === "admin") && (
          <div className="pt-6">
            <div className="px-2 pb-2">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Administration
              </h3>
            </div>
            {adminNavigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={cn(
                      "group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors",
                      isActive
                        ? "bg-red-600 text-white"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "mr-3 h-5 w-5 flex-shrink-0",
                        isActive
                          ? "text-white"
                          : "text-red-500 group-hover:text-red-600"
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
      
      {/* User Profile */}
      <div className="flex-shrink-0 flex border-t border-slate-200 p-4">
        <div className="flex items-center w-full">
          <div>
            <img
              className="inline-block h-9 w-9 rounded-full object-cover"
              src={user?.profileImageUrl || `https://ui-avatars.com/api/?name=${(user?.firstName || '')}+${(user?.lastName || '')}&background=3B82F6&color=fff`}
              alt="User avatar"
            />
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-slate-700">
              {user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user?.email || "User"
              }
            </p>
            <p className="text-xs font-medium text-slate-500">
              {user?.role === "founder" ? "Founder" : 
               user?.role === "admin" ? "Admin" : 
               user?.role === "manager" ? "Manager" : "Employee"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.location.href = "/api/logout"}
            className="text-slate-400 hover:text-slate-600"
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
