import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Menu, 
  X, 
  Shield, 
  BarChart3, 
  FileText, 
  Building, 
  Settings, 
  Users,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface MobileAdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  stats?: {
    totalComplaints: number;
    resolved: number;
    pending: number;
    escalated: number;
  };
}

const MobileAdminSidebar = ({ activeTab, onTabChange, stats }: MobileAdminSidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'complaints', label: 'Complaints', icon: FileText },
    { id: 'departments', label: 'Departments', icon: Building },
    { id: 'controls', label: 'Admin Controls', icon: Settings },
  ];

  const quickStats = stats ? [
    { label: 'Total', value: stats.totalComplaints, icon: FileText, color: 'text-primary' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle, color: 'text-success' },
    { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-blue-600' },
    { label: 'Escalated', value: stats.escalated, icon: AlertTriangle, color: 'text-warning' },
  ] : [];

  return (
    <>
      {/* Mobile Sidebar Trigger */}
      <div className="md:hidden fixed top-20 left-4 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="sm"
          className="rounded-full w-12 h-12 shadow-lg bg-primary hover:bg-primary/90"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setIsOpen(false)}>
          <div 
            className="w-80 h-full bg-background border-r shadow-xl p-0 animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="h-full rounded-none border-0">
              <CardHeader className="bg-primary text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-6 w-6" />
                    <CardTitle className="text-lg">Admin Panel</CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-4 space-y-4">
                {/* Quick Stats */}
                {quickStats.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Quick Stats
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {quickStats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                          <div key={index} className="bg-muted/30 rounded-lg p-3 text-center">
                            <Icon className={`h-4 w-4 mx-auto mb-1 ${stat.color}`} />
                            <div className="text-lg font-bold">{stat.value.toLocaleString()}</div>
                            <div className="text-xs text-muted-foreground">{stat.label}</div>
                          </div>
                        );
                      })}
                    </div>
                    <Separator />
                  </div>
                )}

                {/* Navigation Items */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Navigation
                  </h3>
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <Button
                        key={item.id}
                        variant={isActive ? "default" : "ghost"}
                        className="w-full justify-start gap-3 py-3"
                        onClick={() => {
                          onTabChange(item.id);
                          setIsOpen(false);
                        }}
                      >
                        <Icon className="h-5 w-5" />
                        {item.label}
                        {isActive && (
                          <Badge variant="secondary" className="ml-auto">
                            Active
                          </Badge>
                        )}
                      </Button>
                    );
                  })}
                </div>

                {/* User Section */}
                <Separator />
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold">Admin User</div>
                    <div className="text-sm text-muted-foreground">System Administrator</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileAdminSidebar;