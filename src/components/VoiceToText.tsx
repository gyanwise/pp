
import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, MicOff, Volume2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface VoiceToTextProps {
  onTranscript: (text: string) => void;
  isActive?: boolean;
}

const VoiceToText = ({ onTranscript, isActive = false }: VoiceToTextProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef<any>(null);

  const startRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast.error('Speech recognition not supported in this browser');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-IN';

    recognition.onstart = () => {
      setIsRecording(true);
      setIsProcessing(false);
      toast.success('Voice recording started');
    };

    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      
      if (finalTranscript) {
        setTranscript(finalTranscript);
        onTranscript(finalTranscript);
      }
    };

    recognition.onerror = (event: any) => {
      toast.error('Speech recognition error: ' + event.error);
      setIsRecording(false);
      setIsProcessing(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
      setIsProcessing(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsProcessing(true);
    }
  };

  const playTranscript = () => {
    if (transcript && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(transcript);
      utterance.lang = 'en-IN';
      speechSynthesis.speak(utterance);
    }
  };

  if (!isActive) return null;

  return (
    <Card className="border-2 border-primary/20 bg-primary/5">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-primary">Voice Complaint</h3>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isProcessing}
              className={isRecording ? 'bg-red-50 text-red-600' : ''}
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isRecording ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
              {isProcessing ? 'Processing...' : isRecording ? 'Stop' : 'Record'}
            </Button>
            
            {transcript && (
              <Button
                variant="outline"
                size="sm"
                onClick={playTranscript}
              >
                <Volume2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {isRecording && (
          <div className="flex items-center space-x-2 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-red-600">Recording... Speak clearly</span>
          </div>
        )}

        {transcript && (
          <div className="bg-white p-3 rounded-lg border text-sm">
            <div className="font-medium text-muted-foreground mb-1">Transcript:</div>
            <p className="text-foreground">{transcript}</p>
          </div>
        )}

        <div className="text-xs text-muted-foreground mt-2">
          💡 Tip: Speak clearly and mention location, problem type, and details
        </div>
      </CardContent>
    </Card>
  );
};

export default VoiceToText;
