import React, { useState, useRef, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, MapPin, Clock, CheckCircle, AlertCircle } from "lucide-react";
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
  watermarkedBlob?: Blob;
}

interface LiveCameraProps {
  onPhotoCapture: (photo: CapturedPhoto) => void;
  disabled?: boolean;
}

const LiveCamera: React.FC<LiveCameraProps> = ({ onPhotoCapture, disabled }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<CapturedPhoto | null>(null);
  const [locationStatus, setLocationStatus] = useState<'checking' | 'granted' | 'denied'>('checking');
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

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

          // Reverse geocoding using a free service
          try {
            const response = await fetch(
              `https://api.openstreetmap.org/reverse?format=json&lat=${locationData.latitude}&lon=${locationData.longitude}&zoom=18&addressdetails=1`
            );
            const data = await response.json();
            locationData.address = data.display_name || 'Address not found';
          } catch (error) {
            console.warn('Reverse geocoding failed:', error);
            locationData.address = `${locationData.latitude.toFixed(6)}, ${locationData.longitude.toFixed(6)}`;
          }

          setLocationStatus('granted');
          resolve(locationData);
        },
        (error) => {
          setLocationStatus('denied');
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
    });
  };

  const addWatermarkToImage = async (imageFile: File, location: LocationData): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        // Set canvas size to image size
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw the original image
        ctx.drawImage(img, 0, 0);

        // Add watermark
        const fontSize = Math.max(img.width * 0.03, 20);
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;

        // Prepare watermark text
        const timestamp = new Date(location.timestamp).toLocaleString();
        const coordinates = `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`;
        const accuracy = `±${location.accuracy.toFixed(0)}m`;
        
        const watermarkLines = [
          `📍 ${coordinates}`,
          `🕒 ${timestamp}`,
          `📡 ${accuracy}`,
          '🚫 PeoplePower.in - Live Capture Only'
        ];

        // Position watermark at bottom
        const lineHeight = fontSize * 1.2;
        const startY = img.height - (watermarkLines.length * lineHeight) - 20;

        watermarkLines.forEach((line, index) => {
          const y = startY + (index * lineHeight);
          ctx.strokeText(line, 20, y);
          ctx.fillText(line, 20, y);
        });

        // Convert to blob
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to create watermarked image'));
          }
        }, 'image/jpeg', 0.9);
      };
      
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = URL.createObjectURL(imageFile);
    });
  };

  const handleCameraCapture = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsCapturing(true);
    
    try {
      // Get current location
      const location = await getCurrentLocation();
      
      // Create preview URL
      const preview = URL.createObjectURL(file);
      
      // Add watermark
      const watermarkedBlob = await addWatermarkToImage(file, location);
      
      const photo: CapturedPhoto = {
        file,
        preview,
        location,
        watermarkedBlob
      };
      
      setCapturedPhoto(photo);
      setShowPreview(true);
      toast.success('Photo captured with GPS coordinates!');
      
    } catch (error) {
      console.error('Camera capture error:', error);
      toast.error('Failed to capture location. Please enable GPS and try again.');
    } finally {
      setIsCapturing(false);
    }
  }, []);

  const handleConfirmPhoto = () => {
    if (capturedPhoto) {
      onPhotoCapture(capturedPhoto);
      toast.success('Photo added to complaint');
    }
  };

  const handleRetakePhoto = () => {
    if (capturedPhoto) {
      URL.revokeObjectURL(capturedPhoto.preview);
      setCapturedPhoto(null);
    }
    setShowPreview(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerCamera = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Camera className="h-5 w-5" />
          <span>Live Photo Evidence</span>
        </CardTitle>
        <CardDescription>
          Capture live photo with GPS verification - Gallery uploads not allowed
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Location Status */}
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">Location Status:</span>
          <Badge 
            variant={locationStatus === 'granted' ? 'default' : locationStatus === 'denied' ? 'destructive' : 'secondary'}
          >
            {locationStatus === 'granted' ? 'GPS Ready' : locationStatus === 'denied' ? 'GPS Denied' : 'Checking GPS...'}
          </Badge>
        </div>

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

        {!showPreview ? (
          /* Camera Trigger */
          <div className="text-center space-y-4">
            <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 bg-primary/5">
              <Camera className="h-16 w-16 mx-auto mb-4 text-primary/60" />
              <h3 className="font-semibold text-lg mb-2">Take Live Photo</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Use your device camera to capture real-time evidence with GPS coordinates
              </p>
              <Button 
                onClick={triggerCamera}
                disabled={disabled || isCapturing || locationStatus === 'denied'}
                size="lg"
                className="w-full"
              >
                {isCapturing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Capturing...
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
              <div className="flex items-center space-x-2 text-destructive text-sm">
                <AlertCircle className="h-4 w-4" />
                <span>Please enable location services to capture photos</span>
              </div>
            )}
          </div>
        ) : (
          /* Photo Preview */
          <div className="space-y-4">
            <div ref={previewRef} className="relative">
              <img 
                src={capturedPhoto?.preview} 
                alt="Captured evidence" 
                className="w-full h-64 object-cover rounded-lg border"
              />
              <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                <CheckCircle className="h-3 w-3 mr-1" />
                GPS Verified
              </Badge>
            </div>

            {/* Location Info */}
            {capturedPhoto && (
              <div className="bg-muted p-3 rounded-lg space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-medium">Location:</span>
                  <span>{capturedPhoto.location.address}</span>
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
                <Camera className="h-4 w-4 mr-2" />
                Retake
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveCamera;