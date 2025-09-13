import React, { useState, useRef, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, MapPin, Clock, CheckCircle, AlertCircle, X } from "lucide-react";
import { toast } from "sonner";

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
  address?: string;
}

interface CapturedPhoto {
  file: File;
  preview: string;
  location: LocationData;
}

interface SimpleLiveCameraProps {
  onPhotoCapture: (photo: CapturedPhoto) => void;
  disabled?: boolean;
}

const SimpleLiveCamera: React.FC<SimpleLiveCameraProps> = ({ onPhotoCapture, disabled }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<CapturedPhoto | null>(null);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'checking' | 'granted' | 'denied'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getCurrentLocation = (): Promise<LocationData> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      setLocationStatus('checking');
      
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const locationData: LocationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: Date.now()
          };

          // Try to get address using free geocoding
          try {
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${locationData.latitude}&longitude=${locationData.longitude}&localityLanguage=en`
            );
            const data = await response.json();
            locationData.address = data.display_name || data.locality || 'Address not found';
          } catch (error) {
            console.log('Geocoding failed, using coordinates');
            locationData.address = `${locationData.latitude.toFixed(6)}, ${locationData.longitude.toFixed(6)}`;
          }

          setLocationStatus('granted');
          resolve(locationData);
        },
        (error) => {
          console.error('Location error:', error);
          setLocationStatus('denied');
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    });
  };

  const handleCameraCapture = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check if it's actually an image
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    console.log('Starting photo capture process...');
    setIsCapturing(true);
    
    try {
      // Get current location
      console.log('Getting location...');
      const location = await getCurrentLocation();
      console.log('Location obtained:', location);
      
      // Create preview URL
      const preview = URL.createObjectURL(file);
      console.log('Preview created');
      
      const photo: CapturedPhoto = {
        file,
        preview,
        location
      };
      
      setCapturedPhoto(photo);
      toast.success('Photo captured with GPS coordinates!');
      console.log('Photo capture completed successfully');
      
    } catch (error) {
      console.error('Camera capture error:', error);
      toast.error('Failed to get location. Photo captured without GPS.');
      
      // Still allow photo without GPS
      const preview = URL.createObjectURL(file);
      const photo: CapturedPhoto = {
        file,
        preview,
        location: {
          latitude: 0,
          longitude: 0,
          accuracy: 0,
          timestamp: Date.now(),
          address: 'Location not available'
        }
      };
      setCapturedPhoto(photo);
    } finally {
      setIsCapturing(false);
    }
  }, []);

  const handleConfirmPhoto = () => {
    if (capturedPhoto) {
      console.log('Confirming photo:', capturedPhoto);
      onPhotoCapture(capturedPhoto);
      toast.success('Photo added to complaint');
    }
  };

  const handleRetakePhoto = () => {
    if (capturedPhoto) {
      URL.revokeObjectURL(capturedPhoto.preview);
      setCapturedPhoto(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setLocationStatus('idle');
  };

  const triggerCamera = () => {
    console.log('Triggering camera...');
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Camera className="h-5 w-5" />
          <span>Live Photo Capture</span>
        </CardTitle>
        <CardDescription>
          Take a photo with GPS location verification
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        
        {/* Location Status */}
        {locationStatus !== 'idle' && (
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">GPS Status:</span>
            <Badge 
              variant={locationStatus === 'granted' ? 'default' : locationStatus === 'denied' ? 'destructive' : 'secondary'}
            >
              {locationStatus === 'granted' ? 'Ready' : locationStatus === 'denied' ? 'Denied' : 'Checking...'}
            </Badge>
          </div>
        )}

        {/* Camera Input (Hidden) */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleCameraCapture}
          className="hidden"
          disabled={disabled || isCapturing}
        />

        {!capturedPhoto ? (
          /* Camera Trigger */
          <div className="text-center space-y-4">
            <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 bg-primary/5">
              <Camera className="h-16 w-16 mx-auto mb-4 text-primary/60" />
              <h3 className="font-semibold text-lg mb-2">Take Live Photo</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Capture evidence with your device camera
              </p>
              <Button 
                onClick={triggerCamera}
                disabled={disabled || isCapturing}
                size="lg"
                className="w-full"
              >
                {isCapturing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Camera className="h-4 w-4 mr-2" />
                    Open Camera
                  </>
                )}
              </Button>
            </div>
            
            {locationStatus === 'denied' && (
              <div className="flex items-center space-x-2 text-destructive text-sm bg-destructive/10 p-3 rounded-lg">
                <AlertCircle className="h-4 w-4" />
                <span>Location access denied. Photos will be saved without GPS data.</span>
              </div>
            )}
          </div>
        ) : (
          /* Photo Preview */
          <div className="space-y-4">
            <div className="relative">
              <img 
                src={capturedPhoto.preview} 
                alt="Captured evidence" 
                className="w-full h-64 object-cover rounded-lg border"
              />
              {capturedPhoto.location.latitude !== 0 && (
                <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  GPS Verified
                </Badge>
              )}
            </div>

            {/* Location Info */}
            {capturedPhoto.location.latitude !== 0 && (
              <div className="bg-muted p-3 rounded-lg space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-medium">Location:</span>
                  <span className="truncate">{capturedPhoto.location.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="font-medium">Captured:</span>
                  <span>{new Date(capturedPhoto.location.timestamp).toLocaleString()}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Coordinates: {capturedPhoto.location.latitude.toFixed(6)}, {capturedPhoto.location.longitude.toFixed(6)} 
                  (±{capturedPhoto.location.accuracy.toFixed(0)}m accuracy)
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button onClick={handleConfirmPhoto} className="flex-1">
                <CheckCircle className="h-4 w-4 mr-2" />
                Use This Photo
              </Button>
              <Button onClick={handleRetakePhoto} variant="outline" className="flex-1">
                <X className="h-4 w-4 mr-2" />
                Retake
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SimpleLiveCamera;