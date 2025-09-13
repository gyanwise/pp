
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, Share2, Download, Copy } from 'lucide-react';
import { toast } from 'sonner';

interface QRCodeGeneratorProps {
  complaintId: string;
  trackingUrl: string;
}

const QRCodeGenerator = ({ complaintId, trackingUrl }: QRCodeGeneratorProps) => {
  const [showQR, setShowQR] = useState(false);

  // Generate QR code URL (using a free QR service)
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(trackingUrl)}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(trackingUrl);
      toast.success('Tracking URL copied to clipboard');
    } catch (err) {
      toast.error('Failed to copy URL');
    }
  };

  const shareComplaint = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Track Complaint ${complaintId}`,
          text: `Track my complaint on PeoplePower.in`,
          url: trackingUrl,
        });
      } catch (err) {
        // Fallback to clipboard
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `complaint-${complaintId}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('QR code downloaded');
  };

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center space-x-2 text-primary">
          <QrCode className="h-5 w-5" />
          <span>Share & Track</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowQR(!showQR)}
            className="flex-1"
          >
            <QrCode className="h-4 w-4 mr-2" />
            {showQR ? 'Hide QR' : 'Show QR'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={shareComplaint}
            className="flex-1"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>

        {showQR && (
          <div className="text-center space-y-3">
            <div className="bg-white p-4 rounded-lg border inline-block">
              <img 
                src={qrCodeUrl} 
                alt={`QR Code for complaint ${complaintId}`}
                className="w-48 h-48 mx-auto"
              />
            </div>
            
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">
                Scan to track complaint: <strong>{complaintId}</strong>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyToClipboard}
                  className="flex-1"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  Copy URL
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={downloadQR}
                  className="flex-1"
                >
                  <Download className="h-3 w-3 mr-1" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
          📱 <strong>Share this QR code</strong> with local officials, media, or community groups to track your complaint's progress publicly.
        </div>
      </CardContent>
    </Card>
  );
};

export default QRCodeGenerator;
