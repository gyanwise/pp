import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { MapPin, Navigation, Crosshair, Globe } from "lucide-react";

interface SimpleLocationPickerProps {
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

const SimpleLocationPicker: React.FC<SimpleLocationPickerProps> = ({
  onLocationSelect,
  initialLocation,
  disabled = false
}) => {
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
    address?: string;
  } | null>(initialLocation ? {
    latitude: initialLocation.latitude,
    longitude: initialLocation.longitude,
    address: 'Selected location'
  } : null);
  
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [manualCoords, setManualCoords] = useState({
    latitude: '',
    longitude: ''
  });

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser');
      return;
    }

    setIsDetectingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Try to get address using a free geocoding service
        let address = 'Current location detected';
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const data = await response.json();
          if (data && data.display_name) {
            address = data.display_name;
          } else if (data && data.locality) {
            address = `${data.locality}, ${data.countryName}`;
          }
        } catch (error) {
          console.log('Geocoding not available, using coordinates only');
        }
        
        const location = { latitude, longitude, address };
        setCurrentLocation(location);
        onLocationSelect(location);
        
        toast.success('Current location detected successfully');
        setIsDetectingLocation(false);
      },
      (error) => {
        console.error('Geolocation error:', error);
        toast.error('Unable to detect your location. Please enter coordinates manually.');
        setIsDetectingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const handleManualCoordinates = () => {
    const lat = parseFloat(manualCoords.latitude);
    const lng = parseFloat(manualCoords.longitude);
    
    if (isNaN(lat) || isNaN(lng)) {
      toast.error('Please enter valid latitude and longitude values');
      return;
    }
    
    if (lat < -90 || lat > 90) {
      toast.error('Latitude must be between -90 and 90');
      return;
    }
    
    if (lng < -180 || lng > 180) {
      toast.error('Longitude must be between -180 and 180');
      return;
    }
    
    const location = { 
      latitude: lat, 
      longitude: lng, 
      address: 'Manually entered coordinates' 
    };
    setCurrentLocation(location);
    onLocationSelect(location);
    
    toast.success('Location set successfully');
  };

  const openInMaps = () => {
    if (!currentLocation) return;
    
    const { latitude, longitude } = currentLocation;
    const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5" />
          <span>Location Selection</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        
        {/* Auto Location Detection */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Option 1: Auto-detect Location</h4>
          <Button
            onClick={getCurrentLocation}
            disabled={disabled || isDetectingLocation}
            className="w-full flex items-center space-x-2"
            variant="default"
          >
            {isDetectingLocation ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
            ) : (
              <Crosshair className="h-4 w-4" />
            )}
            <span>
              {isDetectingLocation ? 'Detecting Location...' : 'Use Current Location (GPS)'}
            </span>
          </Button>
        </div>

        {/* Manual Coordinates */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Option 2: Enter Coordinates Manually</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Input
              placeholder="Latitude (e.g., 28.6139)"
              value={manualCoords.latitude}
              onChange={(e) => setManualCoords(prev => ({ ...prev, latitude: e.target.value }))}
              disabled={disabled}
              type="number"
              step="any"
            />
            <Input
              placeholder="Longitude (e.g., 77.2090)"
              value={manualCoords.longitude}
              onChange={(e) => setManualCoords(prev => ({ ...prev, longitude: e.target.value }))}
              disabled={disabled}
              type="number"
              step="any"
            />
            <Button 
              onClick={handleManualCoordinates}
              disabled={disabled || !manualCoords.latitude || !manualCoords.longitude}
              variant="outline"
              className="w-full"
            >
              Set Location
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            💡 Tip: You can get coordinates from Google Maps by right-clicking on a location
          </p>
        </div>

        {/* Current Location Display */}
        {currentLocation && (
          <div className="space-y-3 bg-muted p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Navigation className="h-4 w-4 text-success" />
                <span className="text-sm font-medium">Selected Location:</span>
              </div>
              <Button
                onClick={openInMaps}
                size="sm"
                variant="outline"
                className="flex items-center space-x-1"
              >
                <Globe className="h-3 w-3" />
                <span>View on Maps</span>
              </Button>
            </div>
            
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="font-mono">
                  📍 {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
                </Badge>
              </div>
              
              {currentLocation.address && (
                <p className="text-sm text-muted-foreground">
                  📍 {currentLocation.address}
                </p>
              )}
              
              <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                <div>
                  <strong>Latitude:</strong> {currentLocation.latitude.toFixed(6)}
                </div>
                <div>
                  <strong>Longitude:</strong> {currentLocation.longitude.toFixed(6)}
                </div>
              </div>
            </div>
          </div>
        )}

        {disabled && (
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Please select a complaint category first to enable location selection
            </p>
          </div>
        )}

        {/* Quick Help */}
        <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
          <h5 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
            Need help finding coordinates?
          </h5>
          <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
            <li>• Use "Current Location" for automatic GPS detection</li>
            <li>• Right-click any location on Google Maps to get coordinates</li>
            <li>• Search for your location on maps.google.com</li>
            <li>• Major cities: Delhi (28.6139, 77.2090), Mumbai (19.0760, 72.8777)</li>
          </ul>
        </div>
        
      </CardContent>
    </Card>
  );
};

export default SimpleLocationPicker;