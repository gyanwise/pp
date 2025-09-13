import React, { useState, useRef, useEffect } from 'react';
import mapboxgl from 'mapbox-gl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { MapPin, Calendar, Filter, Search, RefreshCw } from "lucide-react";
import 'mapbox-gl/dist/mapbox-gl.css';

// Mock complaint data - replace with real data from backend
const mockComplaints = [
  {
    id: 'PPI12345678',
    title: 'Broken Street Light',
    description: 'Street light not working for 3 days, causing safety issues',
    category: 'Roads & Infrastructure', 
    status: 'Pending',
    latitude: 28.6139,
    longitude: 77.2090,
    timestamp: Date.now() - 86400000,
    address: 'Connaught Place, New Delhi',
    photo: '/placeholder.svg',
    priority: 'High'
  },
  {
    id: 'PPI12345679',
    title: 'Water Supply Issue',
    description: 'No water supply in the area for 2 days',
    category: 'Water Supply & Sanitation',
    status: 'In Progress', 
    latitude: 28.6129,
    longitude: 77.2295,
    timestamp: Date.now() - 172800000,
    address: 'India Gate, New Delhi',
    photo: '/placeholder.svg',
    priority: 'Critical'
  },
  {
    id: 'PPI12345680',
    title: 'Road Pothole',
    description: 'Large pothole causing vehicle damage',
    category: 'Roads & Infrastructure',
    status: 'Resolved',
    latitude: 28.6169,
    longitude: 77.2065,
    timestamp: Date.now() - 259200000,
    address: 'Rajpath, New Delhi',
    photo: '/placeholder.svg',
    priority: 'Medium'
  }
];

interface ComplaintMapProps {
  newComplaint?: {
    latitude: number;
    longitude: number;
    title: string;
    description: string;
    category: string;
  } | null;
  height?: string;
}

const ComplaintMap: React.FC<ComplaintMapProps> = ({ newComplaint, height = "500px" }) => {
  const [selectedComplaint, setSelectedComplaint] = useState<typeof mockComplaints[0] | null>(null);
  const [complaints, setComplaints] = useState(mockComplaints);
  const [filteredComplaints, setFilteredComplaints] = useState(mockComplaints);
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    search: ''
  });
  
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<{ [key: string]: mapboxgl.Marker }>({});

  // Mapbox token for full functionality
  const MAPBOX_TOKEN = 'pk.eyJ1IjoiaGFyc2hkaGF3bGUiLCJhIjoiY21lcXozN3piMDE3NTJrc2JndGNxNndzeiJ9.c3Py-vljQhDftb0uRKTOqw';

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    // Set Mapbox token for map functionality
    mapboxgl.accessToken = MAPBOX_TOKEN;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [77.2090, 28.6139],
      zoom: 12
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    map.current.addControl(new mapboxgl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true
      },
      trackUserLocation: true
    }), 'top-right');

    return () => {
      map.current?.remove();
    };
  }, []);

  // Filter complaints
  useEffect(() => {
    let filtered = complaints;
    
    if (filters.status !== 'all') {
      filtered = filtered.filter(c => c.status.toLowerCase() === filters.status);
    }
    
    if (filters.category !== 'all') {
      filtered = filtered.filter(c => c.category === filters.category);
    }
    
    if (filters.search) {
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        c.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        c.address.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    setFilteredComplaints(filtered);
  }, [filters, complaints]);

  // Update markers when filtered complaints change
  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    Object.values(markers.current).forEach(marker => marker.remove());
    markers.current = {};

    // Add markers for filtered complaints
    filteredComplaints.forEach(complaint => {
      const markerElement = document.createElement('div');
      markerElement.className = 'complaint-marker';
      markerElement.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: ${getStatusColor(complaint.status)};
        color: white;
        font-size: 12px;
        position: relative;
      `;
      markerElement.innerHTML = '📍';

      // Add priority indicator
      const priorityDot = document.createElement('div');
      priorityDot.style.cssText = `
        position: absolute;
        top: -2px;
        right: -2px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 1px solid white;
        background-color: ${getPriorityColor(complaint.priority)};
      `;
      markerElement.appendChild(priorityDot);

      const marker = new mapboxgl.Marker(markerElement)
        .setLngLat([complaint.longitude, complaint.latitude])
        .addTo(map.current!);

      // Add click handler
      markerElement.addEventListener('click', () => {
        setSelectedComplaint(complaint);
      });

      markers.current[complaint.id] = marker;
    });

    // Add new complaint marker if exists
    if (newComplaint) {
      const newMarkerElement = document.createElement('div');
      newMarkerElement.className = 'new-complaint-marker';
      newMarkerElement.style.cssText = `
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #3b82f6;
        color: white;
        font-size: 14px;
        animation: pulse 2s infinite;
        position: relative;
      `;
      newMarkerElement.innerHTML = '📍';

      const newBadge = document.createElement('div');
      newBadge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #10b981;
        color: white;
        border-radius: 10px;
        padding: 2px 6px;
        font-size: 10px;
        font-weight: bold;
      `;
      newBadge.textContent = 'NEW';
      newMarkerElement.appendChild(newBadge);

      new mapboxgl.Marker(newMarkerElement)
        .setLngLat([newComplaint.longitude, newComplaint.latitude])
        .addTo(map.current!);

      // Center map on new complaint
      map.current.flyTo({
        center: [newComplaint.longitude, newComplaint.latitude],
        zoom: 15
      });
    }
  }, [filteredComplaints, newComplaint]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return '#f59e0b';
      case 'in progress': return '#3b82f6';
      case 'resolved': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical': return '#ef4444';
      case 'high': return '#f97316';
      case 'medium': return '#eab308';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  const handleLocateUser = () => {
    if (navigator.geolocation && map.current) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          map.current!.flyTo({
            center: [longitude, latitude],
            zoom: 15
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const categories = [...new Set(mockComplaints.map(c => c.category))];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>Live Complaint Map</span>
          </div>
          <Badge variant="outline">
            {filteredComplaints.length} complaints
          </Badge>
        </CardTitle>
        <CardDescription>
          Real-time view of all complaints with GPS verification
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search complaints..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button onClick={handleLocateUser} variant="outline" className="w-full">
            <MapPin className="h-4 w-4 mr-2" />
            Locate Me
          </Button>
        </div>

        {/* Map */}
        <div className="relative rounded-lg overflow-hidden border" style={{ height }}>
          <div ref={mapContainer} className="w-full h-full" />
          
          {/* CSS for pulse animation */}
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
              }
              .pulse-animation {
                animation: pulse 2s infinite;
              }
            `
          }} />
          
          {/* Selected Complaint Popup Overlay */}
          {selectedComplaint && (
            <div className="absolute top-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4 z-10 max-w-sm">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedComplaint.title}</h3>
                    <Badge 
                      style={{ backgroundColor: getStatusColor(selectedComplaint.status) }}
                      className="text-white"
                    >
                      {selectedComplaint.status}
                    </Badge>
                  </div>
                  <button 
                    onClick={() => setSelectedComplaint(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>
                </div>
                
                <img 
                  src={selectedComplaint.photo} 
                  alt="Complaint evidence"
                  className="w-full h-32 object-cover rounded"
                />
                
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {selectedComplaint.description}
                  </p>
                  
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{selectedComplaint.address}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(selectedComplaint.timestamp).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="font-medium">ID:</span>
                    <span className="font-mono">{selectedComplaint.id}</span>
                  </div>
                </div>
                
                <Button size="sm" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          )}
          
        </div>

        {/* Map Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {filteredComplaints.filter(c => c.status === 'Pending').length}
            </div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {filteredComplaints.filter(c => c.status === 'In Progress').length}
            </div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {filteredComplaints.filter(c => c.status === 'Resolved').length}
            </div>
            <div className="text-sm text-muted-foreground">Resolved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {filteredComplaints.filter(c => c.priority === 'Critical').length}
            </div>
            <div className="text-sm text-muted-foreground">Critical</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplaintMap;