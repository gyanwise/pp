import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Clock, AlertTriangle } from 'lucide-react';

interface SLATimerProps {
  targetTime: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: string;
}

const SLATimer = ({ targetTime, priority, status }: SLATimerProps) => {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const target = new Date(targetTime).getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

        if (days > 0) {
          setTimeRemaining(`${days}d ${hours}h ${minutes}m`);
        } else if (hours > 0) {
          setTimeRemaining(`${hours}h ${minutes}m`);
        } else {
          setTimeRemaining(`${minutes}m`);
        }
        setIsOverdue(false);
      } else {
        setTimeRemaining('Overdue');
        setIsOverdue(true);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [targetTime]);

  const getPriorityColor = () => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'High':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (status === 'Resolved' || status === 'Completed') {
    return (
      <Badge className="bg-success text-success-foreground">
        <Clock className="h-3 w-3 mr-1" />
        Resolved
      </Badge>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Badge 
        className={`${isOverdue ? 'bg-red-100 text-red-800 border-red-200' : getPriorityColor()} border`}
      >
        {isOverdue ? (
          <AlertTriangle className="h-3 w-3 mr-1" />
        ) : (
          <Clock className="h-3 w-3 mr-1" />
        )}
        {timeRemaining}
      </Badge>
      <span className="text-xs text-muted-foreground">
        {priority} Priority
      </span>
    </div>
  );
};

export default SLATimer;