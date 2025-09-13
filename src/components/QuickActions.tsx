import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Search, 
  Phone, 
  MessageCircle, 
  Shield, 
  Users,
  Zap,
  MapPin 
} from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      title: 'Emergency Services',
      description: 'Police, Fire, Medical',
      icon: Phone,
      color: 'bg-red-100 text-red-600 hover:bg-red-200',
      href: '/contact',
    },
    {
      title: 'File Complaint',
      description: 'Report an issue',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600 hover:bg-blue-200',
      href: '/raise-complaint',
    },
    {
      title: 'Track Status',
      description: 'Check complaint progress',
      icon: Search,
      color: 'bg-green-100 text-green-600 hover:bg-green-200',
      href: '/track-complaint',
    },
    {
      title: 'Women Safety',
      description: 'Report safety issues',
      icon: Shield,
      color: 'bg-purple-100 text-purple-600 hover:bg-purple-200',
      href: '/raise-complaint',
    },
    {
      title: 'Quick Chat',
      description: 'AI Assistant Help',
      icon: MessageCircle,
      color: 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200',
      action: 'openChat',
    },
    {
      title: 'Volunteer',
      description: 'Join our community',
      icon: Users,
      color: 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200',
      href: '/volunteer',
    },
  ];

  const handleQuickAction = (action: string) => {
    if (action === 'openChat') {
      // This would trigger the chatbot
      const chatButton = document.querySelector('[data-chatbot-trigger]') as HTMLElement;
      if (chatButton) {
        chatButton.click();
      }
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {actions.map((action, index) => {
        const Icon = action.icon;
        const content = (
          <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group hover-scale">
            <CardContent className="p-4 text-center">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-2 ${action.color} group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                {action.title}
              </h3>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </CardContent>
          </Card>
        );

        if (action.href) {
          return (
            <Link key={index} to={action.href} className="block">
              {content}
            </Link>
          );
        }

        return (
          <div key={index} onClick={() => action.action && handleQuickAction(action.action)}>
            {content}
          </div>
        );
      })}
    </div>
  );
};

export default QuickActions;