import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  CheckCircle, 
  Clock, 
  FileText, 
  Users,
  Zap,
  Target
} from 'lucide-react';

const LiveStats = () => {
  const [stats, setStats] = useState([
    { 
      icon: FileText, 
      label: "Today's Complaints", 
      value: 47, 
      change: +12, 
      color: "text-primary",
      trend: "up"
    },
    { 
      icon: CheckCircle, 
      label: "Resolved Today", 
      value: 23, 
      change: +8, 
      color: "text-success",
      trend: "up"
    },
    { 
      icon: Clock, 
      label: "Avg Response", 
      value: 2.3, 
      suffix: "hrs",
      change: -0.5, 
      color: "text-warning",
      trend: "down"
    },
    { 
      icon: Target, 
      label: "SLA Achievement", 
      value: 94.2, 
      suffix: "%",
      change: +2.1, 
      color: "text-success",
      trend: "up"
    },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => 
        prevStats.map(stat => ({
          ...stat,
          value: stat.suffix === "%" 
            ? Math.max(85, Math.min(99, stat.value + (Math.random() - 0.5) * 2))
            : stat.suffix === "hrs"
              ? Math.max(1, Math.min(5, stat.value + (Math.random() - 0.5) * 0.2))
              : stat.value + (Math.random() > 0.7 ? 1 : 0)
        }))
      );
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
        
        return (
          <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`h-5 w-5 ${stat.color}`} />
                <Badge variant="outline" className="text-xs">
                  Live
                </Badge>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-end space-x-1">
                  <span className="text-2xl font-bold text-foreground">
                    {typeof stat.value === 'number' && stat.value % 1 !== 0 
                      ? stat.value.toFixed(1) 
                      : Math.floor(stat.value)
                    }
                  </span>
                  {stat.suffix && (
                    <span className="text-sm text-muted-foreground">{stat.suffix}</span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                  <div className={`flex items-center space-x-1 text-xs ${
                    stat.trend === 'up' ? 'text-success' : 'text-primary'
                  }`}>
                    <TrendIcon className="h-3 w-3" />
                    <span>{stat.change > 0 ? '+' : ''}{stat.change}</span>
                  </div>
                </div>
              </div>
              
              {/* Animated background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default LiveStats;