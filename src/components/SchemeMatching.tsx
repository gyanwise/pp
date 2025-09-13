import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ExternalLink, CheckCircle, AlertCircle, XCircle, FileText, Banknote, Heart } from 'lucide-react';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { storage } from '@/lib/storage';

interface Scheme {
  id: string;
  name: string;
  description: string;
  benefits: string;
  eligibility: string[];
  applyLink: string;
  category: string;
  department: string;
  status: 'active' | 'inactive';
}

interface SchemeMatch {
  scheme: Scheme;
  matchType: 'high' | 'partial' | 'not-eligible';
  reason: string;
  score: number;
}

interface SchemeMatchingProps {
  profile: any;
}

// Sample scheme database (would come from backend in real implementation)
const sampleSchemes: Scheme[] = [
  {
    id: '1',
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    description: 'Financial assistance to small and marginal farmers',
    benefits: '₹6,000 per year in three installments',
    eligibility: ['farmer', 'land-owner', 'below-2-hectare'],
    applyLink: 'https://pmkisan.gov.in',
    category: 'Agriculture',
    department: 'Ministry of Agriculture',
    status: 'active'
  },
  {
    id: '2',
    name: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
    description: 'Guaranteed 100 days of employment in rural areas',
    benefits: 'Minimum 100 days of wage employment per financial year',
    eligibility: ['rural', 'below-poverty-line', 'adult'],
    applyLink: 'https://nrega.nic.in',
    category: 'Employment',
    department: 'Ministry of Rural Development',
    status: 'active'
  },
  {
    id: '3',
    name: 'Pradhan Mantri Awas Yojana (PMAY)',
    description: 'Housing scheme for economically weaker sections',
    benefits: 'Subsidy for home purchase/construction',
    eligibility: ['below-6-lakh-income', 'first-time-buyer', 'no-pucca-house'],
    applyLink: 'https://pmaymis.gov.in',
    category: 'Housing',
    department: 'Ministry of Housing and Urban Affairs',
    status: 'active'
  },
  {
    id: '4',
    name: 'Pradhan Mantri Jan Arogya Yojana (Ayushman Bharat)',
    description: 'Health insurance scheme for poor families',
    benefits: 'Health coverage up to ₹5 lakh per family per year',
    eligibility: ['below-poverty-line', 'socio-economic-criteria'],
    applyLink: 'https://pmjay.gov.in',
    category: 'Healthcare',
    department: 'Ministry of Health and Family Welfare',
    status: 'active'
  },
  {
    id: '5',
    name: 'Scholarship for SC/ST Students',
    description: 'Educational scholarship for SC/ST category students',
    benefits: 'Tuition fees, maintenance allowance, and other expenses',
    eligibility: ['sc-st-category', 'student', 'below-income-limit'],
    applyLink: 'https://scholarships.gov.in',
    category: 'Education',
    department: 'Ministry of Social Justice and Empowerment',
    status: 'active'
  },
  {
    id: '6',
    name: 'Pradhan Mantri Mudra Yojana',
    description: 'Loans for micro and small enterprises',
    benefits: 'Collateral-free loans up to ₹10 lakh',
    eligibility: ['business-owner', 'entrepreneur', 'non-agriculture'],
    applyLink: 'https://mudra.org.in',
    category: 'Business',
    department: 'Ministry of Finance',
    status: 'active'
  }
];

const SchemeMatching: React.FC<SchemeMatchingProps> = ({ profile }) => {
  const [matches, setMatches] = useState<SchemeMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterMatch, setFilterMatch] = useState<'all' | 'high' | 'partial' | 'not-eligible'>('all');
  const [sortBy, setSortBy] = useState<'score' | 'name'>('score');
  const [details, setDetails] = useState<Scheme | null>(null);

  useEffect(() => {
    // Simulate AI matching engine
    const performMatching = () => {
      setLoading(true);
      
      setTimeout(() => {
        const schemeMatches = sampleSchemes.map(scheme => {
          const match = calculateMatch(scheme, profile);
          return match;
        }).sort((a, b) => b.score - a.score);
        
        setMatches(schemeMatches);
        setLoading(false);
        
        const eligibleCount = schemeMatches.filter(m => m.matchType !== 'not-eligible').length;
        toast.success(`Found ${eligibleCount} schemes you may be eligible for!`);
      }, 2000);
    };

    performMatching();
  }, [profile]);

  const calculateMatch = (scheme: Scheme, profile: any): SchemeMatch => {
    let score = 0;
    let reasons: string[] = [];
    
    // Farmer schemes
    if (scheme.eligibility.includes('farmer') && profile.occupation === 'farmer') {
      score += 30;
      reasons.push('You are a farmer');
    }
    
    // Income-based matching
    if (scheme.eligibility.includes('below-poverty-line') || scheme.eligibility.includes('below-6-lakh-income')) {
      if (['below-1-lakh', '1-2-lakh', '2-5-lakh'].includes(profile.income)) {
        score += 25;
        reasons.push('Income within eligible range');
      }
    }
    
    // Category-based matching
    if (scheme.eligibility.includes('sc-st-category')) {
      if (['sc', 'st'].includes(profile.casteCategory)) {
        score += 20;
        reasons.push('Belongs to SC/ST category');
      }
    }
    
    // Education-based matching
    if (scheme.eligibility.includes('student')) {
      if (profile.occupation === 'student') {
        score += 20;
        reasons.push('Currently a student');
      }
    }
    
    // Age-based matching (simplified)
    if (scheme.eligibility.includes('adult')) {
      const age = new Date().getFullYear() - new Date(profile.dob).getFullYear();
      if (age >= 18) {
        score += 10;
        reasons.push('Meets age requirement');
      }
    }
    
    // Disability-based matching
    if (profile.disability && scheme.name.toLowerCase().includes('disability')) {
      score += 25;
      reasons.push('Person with disability');
    }
    
    // Rural/urban (simplified - assuming rural if village is filled)
    if (scheme.eligibility.includes('rural') && profile.village) {
      score += 15;
      reasons.push('Rural resident');
    }
    
    // Business schemes
    if (scheme.eligibility.includes('business-owner') && profile.occupation === 'business') {
      score += 25;
      reasons.push('Business owner');
    }
    
    // Determine match type
    let matchType: 'high' | 'partial' | 'not-eligible';
    if (score >= 50) {
      matchType = 'high';
    } else if (score >= 20) {
      matchType = 'partial';
    } else {
      matchType = 'not-eligible';
      reasons = ['Does not meet primary eligibility criteria'];
    }
    
    return {
      scheme,
      matchType,
      reason: reasons.join(', ') || 'No specific eligibility criteria matched',
      score
    };
  };

  const getMatchIcon = (matchType: string) => {
    switch (matchType) {
      case 'high':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'partial':
        return <AlertCircle className="h-5 w-5 text-warning" />;
      default:
        return <XCircle className="h-5 w-5 text-error" />;
    }
  };

  const getMatchBadge = (matchType: string) => {
    switch (matchType) {
      case 'high':
        return <Badge className="status-resolved">High Match</Badge>;
      case 'partial':
        return <Badge className="status-pending">Partial Match</Badge>;
      default:
        return <Badge variant="destructive">Not Eligible</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'agriculture':
        return <FileText className="h-4 w-4" />;
      case 'healthcare':
        return <Heart className="h-4 w-4" />;
      case 'business':
        return <Banknote className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const exportToPDF = () => {
    const eligible = matches.filter(m => m.matchType !== 'not-eligible');
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Eligible Government Schemes', 14, 18);
    autoTable(doc, {
      startY: 26,
      head: [['Name', 'Category', 'Match', 'Score', 'Benefits']],
      body: eligible.map(m => [m.scheme.name, m.scheme.category, m.matchType, `${m.score}`, m.scheme.benefits]),
      styles: { fontSize: 9, cellWidth: 'wrap' },
      columnStyles: { 4: { cellWidth: 80 } }
    });
    doc.save('schemes-eligibility.pdf');
  };

const submitForReview = () => {
  const eligible = matches.filter(m => m.matchType !== 'not-eligible');
  if (!eligible.length) {
    toast.error('No eligible schemes to submit');
    return;
  }
  const profileId = `${(profile?.name || 'citizen').toLowerCase()}-${profile?.dob || ''}`;
  const now = new Date().toISOString().split('T')[0];
  const existing = storage.getJSON<any[]>('pp_reviews', []) || [];
  const newItems = eligible.map((m) => ({
    id: `${Date.now()}-${m.scheme.id}-${Math.floor(Math.random()*1000)}`,
    citizenName: profile?.name || 'Citizen',
    schemeId: m.scheme.id,
    schemeName: m.scheme.name,
    matchType: m.matchType === 'high' ? 'high' : 'partial',
    submittedAt: now,
    status: 'pending',
    aiReason: m.reason,
    profileId,
  }));
  storage.setJSON('pp_reviews', [...existing, ...newItems]);
  toast.success('Submitted for admin review');
};

if (loading) {
    return (
      <Card className="professional-card">
        <CardContent className="py-8 text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Analyzing Your Eligibility</h3>
          <p className="text-muted-foreground">
            Our AI engine is matching your profile with available schemes...
          </p>
        </CardContent>
      </Card>
    );
  }

  const eligibleSchemes = matches.filter(m => m.matchType !== 'not-eligible');
  const highMatches = matches.filter(m => m.matchType === 'high');
  const partialMatches = matches.filter(m => m.matchType === 'partial');
  const filtered = matches
    .filter(m => (filterMatch === 'all' ? true : m.matchType === filterMatch))
    .filter(m => m.scheme.name.toLowerCase().includes(search.toLowerCase()) || m.scheme.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (sortBy === 'score' ? b.score - a.score : a.scheme.name.localeCompare(b.scheme.name)));

  return (
    <div className="space-y-6">
      {/* Filters & Actions */}
      <Card className="professional-card">
        <CardHeader>
          <CardTitle className="text-base">Refine Results</CardTitle>
          <CardDescription>Search, filter and export your recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-2">
              <Input placeholder="Search schemes or categories..." value={search} onChange={(e)=>setSearch(e.target.value)} />
            </div>
            <Select value={filterMatch} onValueChange={(v)=>setFilterMatch(v as any)}>
              <SelectTrigger><SelectValue placeholder="Filter by match" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="high">High match</SelectItem>
                <SelectItem value="partial">Partial match</SelectItem>
                <SelectItem value="not-eligible">Not eligible</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v)=>setSortBy(v as any)}>
              <SelectTrigger><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="score">Score (best first)</SelectItem>
                <SelectItem value="name">Name (A-Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-between pt-4">
            <Button className="btn-government" onClick={submitForReview}>
              Submit for Admin Review
            </Button>
            <Button variant="outline" onClick={exportToPDF}>
              <FileText className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="professional-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-success" />
            Eligibility Summary
          </CardTitle>
          <CardDescription>
            Based on your profile, here's what we found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-success/10 rounded-lg">
              <div className="text-2xl font-bold text-success">{highMatches.length}</div>
              <div className="text-sm text-muted-foreground">High Match Schemes</div>
            </div>
            <div className="text-center p-4 bg-warning/10 rounded-lg">
              <div className="text-2xl font-bold text-warning">{partialMatches.length}</div>
              <div className="text-sm text-muted-foreground">Partial Match Schemes</div>
            </div>
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <div className="text-2xl font-bold text-primary">{eligibleSchemes.length}</div>
              <div className="text-sm text-muted-foreground">Total Eligible</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scheme Cards */}
      <div className="space-y-4">
        {matches.map((match) => (
          <Card key={match.scheme.id} className={`professional-card ${
            match.matchType === 'not-eligible' ? 'opacity-60' : ''
          }`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getCategoryIcon(match.scheme.category)}
                    <CardTitle className="text-lg">{match.scheme.name}</CardTitle>
                    {getMatchIcon(match.matchType)}
                  </div>
                  <CardDescription className="text-responsive">
                    {match.scheme.description}
                  </CardDescription>
                </div>
                <div className="flex flex-col gap-2">
                  {getMatchBadge(match.matchType)}
                  <Badge variant="outline" className="text-xs">
                    {match.scheme.category}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-1">Benefits:</h4>
                <p className="text-sm text-muted-foreground">{match.scheme.benefits}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-sm mb-1">Match Reason:</h4>
                <p className="text-sm text-muted-foreground">{match.reason}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-sm mb-1">Department:</h4>
                <p className="text-sm text-muted-foreground">{match.scheme.department}</p>
              </div>
              
              {match.matchType !== 'not-eligible' && (
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button 
                    className="btn-government flex-1" 
                    onClick={() => window.open(match.scheme.applyLink, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apply Now
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={()=>setDetails(match.scheme)}>
                    View Details
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!details} onOpenChange={(o)=>!o && setDetails(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{details?.name}</DialogTitle>
            <DialogDescription>{details?.description}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-sm mb-1">Benefits</h4>
              <p className="text-sm text-muted-foreground">{details?.benefits}</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1">Department</h4>
              <p className="text-sm text-muted-foreground">{details?.department}</p>
            </div>
            <div className="flex justify-end">
              <Button className="btn-government" onClick={()=> details?.applyLink && window.open(details.applyLink, '_blank')}>
                <ExternalLink className="h-4 w-4 mr-2" />
                Apply Now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SchemeMatching;