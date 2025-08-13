import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { 
  LayoutDashboard, 
  Users, 
  Search, 
  Briefcase, 
  Calendar, 
  BarChart3, 
  Settings, 
  Menu,
  X,
  Zap,
  Sun,
  Moon
} from "lucide-react";

interface SidebarProps {
  className?: string;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { id: 'candidates', label: 'Candidates', icon: Users, path: '/candidates' },
  { id: 'find-candidates', label: 'Find Candidates', icon: Search, path: '/find-candidates' },
  { id: 'jobs', label: 'Jobs', icon: Briefcase, path: '/jobs' },
  { id: 'interviews', label: 'Interviews', icon: Calendar, path: '/interviews' },
  { id: 'reports', label: 'Reports', icon: BarChart3, path: '/reports' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar({ className = "" }: SidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-card/50 backdrop-blur-xl border-r border-border/50">
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <Link href="/" className="flex items-center space-x-3 no-underline group">
          <div className="w-12 h-12 bg-gradient-to-br from-primary via-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
            <Zap className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">Recruit Raptor</h1>
            <p className="text-xs text-muted-foreground font-medium">AI Recruitment Hub</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location === item.path || 
                          (item.path !== '/' && location.startsWith(item.path));
          
          return (
            <Link key={item.id} href={item.path}>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className={`sidebar-item group animate-fade-in ${
                  isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 ${
                  isActive ? 'scale-110' : 'group-hover:scale-105'
                }`} />
                <span className="font-medium">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="p-6 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          className="w-full justify-start rounded-xl hover:bg-accent/50 transition-all duration-200 group h-12"
        >
          <div className="flex items-center space-x-3">
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-yellow-500 group-hover:scale-110 transition-transform duration-200" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600 group-hover:scale-110 transition-transform duration-200" />
            )}
            <span className="font-medium">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </div>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:block fixed left-0 top-0 h-full w-72 bg-card border-r border-border z-40 ${className}`}>
        <SidebarContent />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-card border-b border-border p-4 z-50">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 no-underline">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-lg font-bold text-foreground">Recruit Raptor</h1>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="fixed left-0 top-16 bottom-0 w-72 bg-card" onClick={(e) => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
}
