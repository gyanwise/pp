import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Phone, Shield, Flame, Heart, AlertTriangle, X } from 'lucide-react';

const EmergencyButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const emergencyServices = [
    {
      name: 'Police',
      number: '100',
      icon: Shield,
      color: 'bg-blue-100 text-blue-600',
      description: 'Crime, theft, violence',
    },
    {
      name: 'Fire Brigade',
      number: '101',
      icon: Flame,
      color: 'bg-red-100 text-red-600',
      description: 'Fire, accidents, rescue',
    },
    {
      name: 'Medical Emergency',
      number: '108',
      icon: Heart,
      color: 'bg-green-100 text-green-600',
      description: 'Medical help, ambulance',
    },
    {
      name: 'Women Helpline',
      number: '1091',
      icon: Shield,
      color: 'bg-purple-100 text-purple-600',
      description: 'Women safety, harassment',
    },
    {
      name: 'Disaster Management',
      number: '108',
      icon: AlertTriangle,
      color: 'bg-orange-100 text-orange-600',
      description: 'Natural disasters, NDRF',
    },
    {
      name: 'Emergency Services',
      number: '112',
      icon: Phone,
      color: 'bg-gray-100 text-gray-600',
      description: 'All emergency services',
    },
  ];

  const makeCall = (number: string) => {
    window.open(`tel:${number}`, '_self');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Panel */}
      {isOpen && (
        <Card className="mb-3 w-80 shadow-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Emergency Contacts</CardTitle>
              <Button variant="ghost" size="icon" aria-label="Close" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mb-3">Tap to call the appropriate service.</p>
            <Separator className="my-2" />
            <ul className="space-y-2" role="list" aria-label="Emergency services list">
              {emergencyServices.map((svc) => {
                const Icon = svc.icon;
                return (
                  <li key={`${svc.name}-${svc.number}`}>
                    <button
                      onClick={() => makeCall(svc.number)}
                      className="w-full flex items-center gap-3 border rounded-md p-3 hover:bg-muted transition-colors"
                      aria-label={`Call ${svc.name} on ${svc.number}`}
                    >
                      <span className={`inline-flex items-center justify-center rounded-md p-2 ${svc.color}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1 text-left">
                        <div className="text-sm font-medium">{svc.name}</div>
                        <div className="text-xs text-muted-foreground">{svc.description}</div>
                      </div>
                      <Badge variant="secondary" className="text-xs">{svc.number}</Badge>
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Toggle FAB */}
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-2xl"
        variant="destructive"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Hide emergency contacts' : 'Show emergency contacts'}
      >
        {isOpen ? <X className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
      </Button>
    </div>
  );
};

export default EmergencyButton;
