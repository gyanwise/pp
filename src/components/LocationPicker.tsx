import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { MapPin, Navigation, Search, Crosshair } from "lucide-react";
import 'mapbox-gl/dist/mapbox-gl.css';

interface LocationPickerProps {
  onLocationSelect: (location: {
    latitude: number;
    longitude: number;
    address?: string;
  }) => void;
  initialLocation?: {
    latitude: number;
    longitude: number;
  };
  disabled?: boolean;
}

const LocationPicker: React.FC<LocationPickerProps> = ({
  onLocationSelect,
  initialLocation,
  disabled = false
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const marker = useRef<mapboxgl.Marker | null>(null);
  
  const [mapboxToken, setMapboxToken] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
    address?: string;
  } | null>(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize map when token is available
  useEffect(() => {
    if (!mapboxToken || !mapContainer.current || map.current) return;

    mapboxgl.accessToken = mapboxToken;
    setShowTokenInput(false);

    // Initialize map with India as default center
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: initialLocation ? [initialLocation.longitude, initialLocation.latitude] : [77.2090, 28.6139], // New Delhi
      zoom: initialLocation ? 15 : 10,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add click handler for map
    map.current.on('click', async (e) => {
      if (disabled) return;
      
      const { lng, lat } = e.lngLat;
      updateMarkerPosition(lat, lng);
      
      // Reverse geocoding to get address
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${mapboxToken}`
        );
        const data = await response.json();
        const address = data.features[0]?.place_name || 'Address not found';
        
        const location = { latitude: lat, longitude: lng, address };
        setCurrentLocation(location);
        onLocationSelect(location);
        
        toast.success('Location selected successfully');
      } catch (error) {
        console.error('Reverse geocoding error:', error);
        const location = { latitude: lat, longitude: lng };
        setCurrentLocation(location);
        onLocationSelect(location);
      }
    });

    // Set initial location if provided
    if (initialLocation) {
      updateMarkerPosition(initialLocation.latitude, initialLocation.longitude);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [mapboxToken, initialLocation, disabled, onLocationSelect]);

  const updateMarkerPosition = (lat: number, lng: number) => {
    if (!map.current) return;

    // Remove existing marker
    if (marker.current) {
      marker.current.remove();
    }

    // Add new marker
    marker.current = new mapboxgl.Marker({
      color: '#3B82F6',
      draggable: !disabled
    })
      .setLngLat([lng, lat])
      .addTo(map.current);

    // Make marker draggable and handle drag events
    if (!disabled && marker.current) {
      marker.current.on('dragend', async () => {
        const lngLat = marker.current!.getLngLat();
        try {
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${lngLat.lng},${lngLat.lat}.json?access_token=${mapboxToken}`
          );
          const data = await response.json();
          const address = data.features[0]?.place_name || 'Address not found';
          
          const location = { 
            latitude: lngLat.lat, 
            longitude: lngLat.lng, 
            address 
          };
          setCurrentLocation(location);
          onLocationSelect(location);
        } catch (error) {
          console.error('Reverse geocoding error:', error);
          const location = { 
            latitude: lngLat.lat, 
            longitude: lngLat.lng 
          };
          setCurrentLocation(location);
          onLocationSelect(location);
        }
      });
    }

    // Center map on marker
    map.current.flyTo({
      center: [lng, lat],
      zoom: 15,
      duration: 1000
    });
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser');
      return;
    }

    setIsDetectingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          // Reverse geocoding to get address
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?access_token=${mapboxToken}`
          );
          const data = await response.json();
          const address = data.features[0]?.place_name || 'Address not found';
          
          const location = { latitude, longitude, address };
          setCurrentLocation(location);
          onLocationSelect(location);
          updateMarkerPosition(latitude, longitude);
          
          toast.success('Current location detected successfully');
        } catch (error) {
          console.error('Reverse geocoding error:', error);
          const location = { latitude, longitude };
          setCurrentLocation(location);
          onLocationSelect(location);
          updateMarkerPosition(latitude, longitude);
          
          toast.success('Current location detected (address not available)');
        }
        
        setIsDetectingLocation(false);
      },
      (error) => {
        console.error('Geolocation error:', error);
        toast.error('Unable to detect your location. Please select manually on the map.');
        setIsDetectingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const searchLocation = async () => {
    if (!searchQuery.trim() || !mapboxToken) return;

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchQuery)}.json?access_token=${mapboxToken}&country=IN&limit=1`
      );
      const data = await response.json();
      
      if (data.features && data.features.length > 0) {
        const feature = data.features[0];
        const [lng, lat] = feature.center;
        const address = feature.place_name;
        
        const location = { latitude: lat, longitude: lng, address };
        setCurrentLocation(location);
        onLocationSelect(location);
        updateMarkerPosition(lat, lng);
        
        toast.success('Location found and selected');
      } else {
        toast.error('Location not found. Please try a different search term.');
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Error searching for location');
    }
  };

  if (showTokenInput) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>Setup Map Integration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              To enable interactive maps, please enter your Mapbox public token. 
              Get one free at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
            </p>
            <div className="flex space-x-2">
              <Input
                placeholder="Enter your Mapbox public token"
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                type="password"
              />
              <Button 
                onClick={() => {
                  if (mapboxToken.trim()) {
                    setShowTokenInput(false);
                  } else {
                    toast.error('Please enter a valid Mapbox token');
                  }
                }}
                disabled={!mapboxToken.trim()}
              >
                Setup
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5" />
          <span>Select Complaint Location</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Location Controls */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1 flex space-x-2">
            <Input
              placeholder="Search for a location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
              disabled={disabled}
            />
            <Button 
              onClick={searchLocation}
              disabled={disabled || !searchQuery.trim()}
              size="sm"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <Button
            onClick={getCurrentLocation}
            disabled={disabled || isDetectingLocation}
            size="sm"
            className="flex items-center space-x-2"
          >
            {isDetectingLocation ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
            ) : (
              <Crosshair className="h-4 w-4" />
            )}
            <span>Use Current Location</span>
          </Button>
        </div>

        {/* Map Container */}
        <div className="relative">
          <div 
            ref={mapContainer} 
            className="w-full h-64 rounded-lg border"
            style={{ opacity: disabled ? 0.6 : 1 }}
          />
          {disabled && (
            <div className="absolute inset-0 bg-background/50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Select a complaint category first
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Current Location Display */}
        {currentLocation && (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Navigation className="h-4 w-4 text-success" />
              <span className="text-sm font-medium">Selected Location:</span>
            </div>
            <div className="bg-muted p-3 rounded-lg space-y-1">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">
                  Lat: {currentLocation.latitude.toFixed(6)}
                </Badge>
                <Badge variant="secondary">
                  Lng: {currentLocation.longitude.toFixed(6)}
                </Badge>
              </div>
              {currentLocation.address && (
                <p className="text-sm text-muted-foreground mt-2">
                  {currentLocation.address}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          💡 Tip: Click on the map to select a location, or drag the marker to adjust the position
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationPicker;