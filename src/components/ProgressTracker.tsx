import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ProgressTrackerProps {
  currentStatus: string;
}

const ProgressTracker = ({ currentStatus }: ProgressTrackerProps) => {
  const steps = [
    { id: 1, name: 'Submitted', icon: CheckCircle },
    { id: 2, name: 'Under Review', icon: Clock },
    { id: 3, name: 'In Progress', icon: Clock },
    { id: 4, name: 'Resolved', icon: CheckCircle }
  ];

  const getCurrentStep = () => {
    switch (currentStatus.toLowerCase()) {
      case 'submitted': return 1;
      case 'under review': return 2;
      case 'in progress': return 3;
      case 'resolved': return 4;
      default: return 1;
    }
  };

  const currentStep = getCurrentStep();

  return (
    <div className="flex items-center justify-between w-full p-4 bg-muted rounded-lg">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = step.id <= currentStep;
        const isCurrent = step.id === currentStep;
        
        return (
          <div key={step.id} className="flex flex-col items-center flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
              isCompleted 
                ? 'bg-primary text-primary-foreground' 
                : isCurrent 
                  ? 'bg-warning text-warning-foreground' 
                  : 'bg-muted-foreground text-white'
            }`}>
              <Icon className="h-5 w-5" />
            </div>
            <span className={`text-xs text-center ${
              isCompleted ? 'text-primary font-semibold' : 'text-muted-foreground'
            }`}>
              {step.name}
            </span>
            {index < steps.length - 1 && (
              <div className={`absolute h-px w-20 mt-5 ${
                step.id < currentStep ? 'bg-primary' : 'bg-muted-foreground/30'
              }`} style={{ left: `calc(${(index * 100) / (steps.length - 1)}% + 20px)` }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProgressTracker;