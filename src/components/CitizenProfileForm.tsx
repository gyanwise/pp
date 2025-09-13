import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { storage } from '@/lib/storage';

interface CitizenProfile {
  name: string;
  dob: string;
  gender: string;
  casteCategory: string;
  aadhaar: string;
  state: string;
  district: string;
  village: string;
  income: string;
  occupation: string;
  education: string;
  disability: boolean;
  farmerDetails: string;
  familyMembers: string;
  bankingInfo: string;
}

interface CitizenProfileFormProps {
  onProfileComplete: (profile: CitizenProfile) => void;
}

const CitizenProfileForm: React.FC<CitizenProfileFormProps> = ({ onProfileComplete }) => {
  const [profile, setProfile] = useState<CitizenProfile>({
    name: '',
    dob: '',
    gender: '',
    casteCategory: '',
    aadhaar: '',
    state: 'Maharashtra',
    district: '',
    village: '',
    income: '',
    occupation: '',
    education: '',
    disability: false,
    farmerDetails: '',
    familyMembers: '',
    bankingInfo: ''
  });

  const [docs, setDocs] = useState<{ name: string; size: number }[]>([]);
  const [loadedFromSave, setLoadedFromSave] = useState(false);

  useEffect(() => {
    const saved = storage.getJSON<CitizenProfile>('pp_profile');
    if (saved) {
      setProfile(saved);
      setLoadedFromSave(true);
    }
    const savedDocs = storage.getJSON<{ name: string; size: number }[]>('pp_docs', []);
    setDocs(savedDocs || []);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.name || !profile.dob || !profile.gender || !profile.income || !profile.occupation) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Profile completed successfully!');
    onProfileComplete(profile);
  };

  const handleSaveProfile = () => {
    storage.setJSON('pp_profile', profile);
    toast.success('Profile saved locally');
  };

  const handleDocUpload = (files: FileList | null) => {
    if (!files?.length) return;
    const newDocs = [...docs];
    Array.from(files).forEach(f => newDocs.push({ name: f.name, size: f.size }));
    setDocs(newDocs);
    storage.setJSON('pp_docs', newDocs);
    toast.success('Documents added');
  };

  const updateProfile = (field: keyof CitizenProfile, value: string | boolean) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Personal Information</CardTitle>
          <CardDescription>Basic details about yourself</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => updateProfile('name', e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth *</Label>
              <Input
                id="dob"
                type="date"
                value={profile.dob}
                onChange={(e) => updateProfile('dob', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select onValueChange={(value) => updateProfile('gender', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="caste">Caste Category (Optional)</Label>
              <Select onValueChange={(value) => updateProfile('casteCategory', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="obc">OBC</SelectItem>
                  <SelectItem value="sc">SC</SelectItem>
                  <SelectItem value="st">ST</SelectItem>
                  <SelectItem value="nt">NT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="aadhaar">Aadhaar Number</Label>
              <Input
                id="aadhaar"
                value={profile.aadhaar}
                onChange={(e) => updateProfile('aadhaar', e.target.value)}
                placeholder="XXXX-XXXX-XXXX"
                maxLength={12}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Location Details</CardTitle>
          <CardDescription>Your residential information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Select value={profile.state} onValueChange={(value) => updateProfile('state', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="Gujarat">Gujarat</SelectItem>
                  <SelectItem value="Karnataka">Karnataka</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              <Input
                id="district"
                value={profile.district}
                onChange={(e) => updateProfile('district', e.target.value)}
                placeholder="Enter district"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="village">Village/Ward</Label>
              <Input
                id="village"
                value={profile.village}
                onChange={(e) => updateProfile('village', e.target.value)}
                placeholder="Enter village/ward"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Economic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Economic Details</CardTitle>
          <CardDescription>Income and occupation information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="income">Annual Income *</Label>
              <Select onValueChange={(value) => updateProfile('income', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select income range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="below-1-lakh">Below ₹1 Lakh</SelectItem>
                  <SelectItem value="1-2-lakh">₹1-2 Lakh</SelectItem>
                  <SelectItem value="2-5-lakh">₹2-5 Lakh</SelectItem>
                  <SelectItem value="5-8-lakh">₹5-8 Lakh</SelectItem>
                  <SelectItem value="above-8-lakh">Above ₹8 Lakh</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="occupation">Occupation *</Label>
              <Select onValueChange={(value) => updateProfile('occupation', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select occupation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="farmer">Farmer</SelectItem>
                  <SelectItem value="labour">Labour</SelectItem>
                  <SelectItem value="government">Government Employee</SelectItem>
                  <SelectItem value="private">Private Employee</SelectItem>
                  <SelectItem value="business">Business Owner</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="unemployed">Unemployed</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="education">Education Level</Label>
              <Select onValueChange={(value) => updateProfile('education', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select education" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="illiterate">Illiterate</SelectItem>
                  <SelectItem value="primary">Primary (1-5)</SelectItem>
                  <SelectItem value="secondary">Secondary (6-10)</SelectItem>
                  <SelectItem value="higher-secondary">Higher Secondary (11-12)</SelectItem>
                  <SelectItem value="graduate">Graduate</SelectItem>
                  <SelectItem value="postgraduate">Post Graduate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox
              id="disability"
              checked={profile.disability}
              onCheckedChange={(checked) => updateProfile('disability', checked as boolean)}
            />
            <Label htmlFor="disability">Person with Disability (PWD)</Label>
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Additional Information</CardTitle>
          <CardDescription>Optional details for better scheme matching</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="family">Family Details</Label>
            <Textarea
              id="family"
              value={profile.familyMembers}
              onChange={(e) => updateProfile('familyMembers', e.target.value)}
              placeholder="Number of family members, dependents, etc."
              rows={3}
            />
          </div>
          
          {profile.occupation === 'farmer' && (
            <div className="space-y-2">
              <Label htmlFor="farmer">Farmer Details</Label>
              <Textarea
                id="farmer"
                value={profile.farmerDetails}
                onChange={(e) => updateProfile('farmerDetails', e.target.value)}
                placeholder="Land size, crop types, farming methods, etc."
                rows={3}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="banking">Banking Information (Optional)</Label>
            <Input
              id="banking"
              value={profile.bankingInfo}
              onChange={(e) => updateProfile('bankingInfo', e.target.value)}
              placeholder="Bank account number, IFSC code (for scheme benefits)"
            />
          </div>
        </CardContent>
      </Card>

      {/* Documents & DigiLocker */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Documents & DigiLocker (Beta)</CardTitle>
          <CardDescription>Optionally attach documents to speed up applications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input type="file" multiple onChange={(e)=>handleDocUpload(e.target.files)} />
          {docs.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">Attached documents:</p>
              <ul className="list-disc pl-5 text-sm space-y-1">
                {docs.map((d, i)=> (
                  <li key={i}>{d.name} <span className="text-muted-foreground">({Math.round(d.size/1024)} KB)</span></li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-xs text-muted-foreground">Full DigiLocker integration will enable secure document fetch and auto-fill.</p>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3 justify-end">
        <Button type="button" variant="outline" onClick={handleSaveProfile}>Save Profile</Button>
        <Button type="button" variant="secondary" onClick={()=>window.open('https://www.digilocker.gov.in', '_blank')}>Connect DigiLocker</Button>
        <Button type="submit" className="btn-government px-8">Complete Profile & Find Schemes</Button>
      </div>
    </form>
  );
};

export default CitizenProfileForm;