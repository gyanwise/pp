import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { User, FileCheck, Settings } from 'lucide-react';
import CitizenProfileForm from '@/components/CitizenProfileForm';
import SchemeMatching from '@/components/SchemeMatching';
import AdminSchemeReview from '@/components/AdminSchemeReview';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
const SchemeAdvisor = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [citizenProfile, setCitizenProfile] = useState(null);

  useEffect(() => {
    document.title = 'Government Scheme Advisor | PeoplePower.in';
    const descName = 'description';
    let meta = document.querySelector(`meta[name="${descName}"]`) as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', descName);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', "Get personalized government scheme recommendations based on your profile.");

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', window.location.href);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-trust">
      <Navigation />
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container-mobile py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="heading-responsive font-bold text-foreground">
                Government Scheme Advisor
              </h1>
              <p className="text-muted-foreground text-responsive">
                Discover government schemes you're eligible for
              </p>
            </div>
            <Badge variant="secondary" className="w-fit">
              Beta Version
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-mobile py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Your Profile</span>
              <span className="sm:hidden">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="schemes" className="flex items-center gap-2">
              <FileCheck className="h-4 w-4" />
              <span className="hidden sm:inline">Eligible Schemes</span>
              <span className="sm:hidden">Schemes</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Admin Panel</span>
              <span className="sm:hidden">Admin</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card className="professional-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Citizen Profile
                </CardTitle>
                <CardDescription>
                  Complete your profile to get personalized scheme recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CitizenProfileForm 
                  onProfileComplete={(profile) => {
                    setCitizenProfile(profile);
                    setActiveTab('schemes');
                  }}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schemes" className="space-y-6">
            {citizenProfile ? (
              <SchemeMatching profile={citizenProfile} />
            ) : (
              <Card className="professional-card">
                <CardContent className="py-8 text-center">
                  <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Complete Your Profile First</h3>
                  <p className="text-muted-foreground mb-4">
                    Please complete your citizen profile to see eligible schemes
                  </p>
                  <Button onClick={() => setActiveTab('profile')}>
                    Go to Profile
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="admin" className="space-y-6">
            <AdminSchemeReview />
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
};

export default SchemeAdvisor;