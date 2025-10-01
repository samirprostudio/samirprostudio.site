
"use client";

import { useState, useRef, useTransition, useCallback, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { YouTubePlayer } from './youtube-player';
import { useToast } from '@/hooks/use-toast';
import { Play, Video, VolumeX, Volume2, Pause } from 'lucide-react';
import { Label } from './ui/label';

function extractVideoId(url: string): string | null {
  if (!url) return null;
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

export function VideoDashboard() {
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const playersRef = useRef<any[]>([]);
  const { toast } = useToast();
  const [, startTransition] = useTransition();

  const isMutedRef = useRef(true);
  const isPlayingRef = useRef(false);

  const muteButtonRef = useRef<HTMLButtonElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);

  const updateButtons = () => {
    if (muteButtonRef.current) {
        muteButtonRef.current.innerHTML = isMutedRef.current 
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 h-4 w-4"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg> Unmute All`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 h-4 w-4"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg> Mute All`;
    }
    if (playButtonRef.current) {
        playButtonRef.current.innerHTML = isPlayingRef.current
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 h-4 w-4"><rect x="14" y="4" width="4" height="16" rx="1"></rect><rect x="6" y="4" width="4" height="16" rx="1"></rect></svg> Pause All`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 h-4 w-4"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg> Play All`;
    }
  };
  
  const handleSetVideo = () => {
    const videoId = extractVideoId(inputValue);
    if (!videoId && inputValue.trim() !== '') {
      toast({
        variant: "destructive",
        title: "Invalid YouTube URL",
        description: "Please enter a valid YouTube video URL.",
      });
      return;
    }

    startTransition(() => {
        setCurrentVideoId(videoId);
    });

    if (videoId) {
        isPlayingRef.current = true;
        isMutedRef.current = true; // Mute by default as requested
        updateButtons();
    }
  };

  const handlePlayerReady = useCallback((player: any, index: number) => {
    playersRef.current[index] = player;
    if (player) {
      if (isMutedRef.current) player.mute();
      else player.unMute();
      
      if (isPlayingRef.current) player.playVideo();
      else player.pauseVideo();
    }
  }, []);

  const togglePlayPauseAll = () => {
    isPlayingRef.current = !isPlayingRef.current;
    updateButtons();
    
    playersRef.current.forEach(player => {
        if (player && typeof player.playVideo === 'function' && typeof player.pauseVideo === 'function') {
            if (isPlayingRef.current) {
                player.playVideo();
            } else {
                player.pauseVideo();
            }
        }
    });
  };

  const toggleMuteAll = () => {
    isMutedRef.current = !isMutedRef.current;
    updateButtons();
    
    playersRef.current.forEach(player => {
      if (player && typeof player.mute === 'function' && typeof player.unMute === 'function') {
        if (isMutedRef.current) player.mute();
        else player.unMute();
      }
    });
  };
  
  useEffect(() => {
      updateButtons();
  }, []);

  return (
    <div className="space-y-4">
        <Card>
            <CardHeader>
                <CardTitle>Controls</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-4">
                 <div className="space-y-2 w-full md:w-auto md:flex-grow">
                    <Label htmlFor="video-url" className="flex items-center gap-2 text-sm"><Video className="w-4 h-4"/>YouTube Video URL</Label>
                    <div className="flex gap-2">
                    <Input
                        id="video-url"
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="max-w-xs"
                    />
                    <Button onClick={handleSetVideo}>
                        Set Video
                    </Button>
                    </div>
                </div>
                <div className="flex gap-2 items-center pt-5">
                     <Button ref={muteButtonRef} onClick={toggleMuteAll} variant="outline">
                        <VolumeX className="mr-2 h-4 w-4" /> Mute All
                    </Button>
                    <Button ref={playButtonRef} onClick={togglePlayPauseAll} disabled={!currentVideoId}>
                        <Play className="mr-2 h-4 w-4" /> Play All
                    </Button>
                </div>
            </CardContent>
        </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Video Grid</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 xl:grid-cols-10 gap-4">
            {Array.from({ length: 100 }).map((_, i) => (
                <YouTubePlayer
                  key={`video-player-${i}`}
                  videoId={currentVideoId}
                  onReady={(player) => handlePlayerReady(player, i)}
                  stagger={i}
                />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
