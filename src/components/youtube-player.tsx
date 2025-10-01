
"use client";

import { useEffect, useRef, memo } from 'react';
import { useYouTubeApi } from '@/hooks/use-youtube-api';
import { Card } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { VideoOff } from 'lucide-react';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubePlayerProps {
  videoId: string | null;
  onReady: (player: any) => void;
  stagger: number;
}

const YouTubePlayerComponent = ({ videoId, onReady, stagger }: YouTubePlayerProps) => {
  const apiStatus = useYouTubeApi();
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (apiStatus !== 'ready' || !playerContainerRef.current) {
      return;
    }

    if (playerRef.current) {
      playerRef.current.destroy();
      playerRef.current = null;
    }
    
    // Stagger the creation of players to avoid overwhelming the browser
    const createPlayer = () => {
        if (videoId && playerContainerRef.current) {
            playerRef.current = new window.YT.Player(playerContainerRef.current, {
                videoId: videoId,
                height: '100%',
                width: '100%',
                playerVars: {
                    playsinline: 1,
                    controls: 0,
                    modestbranding: 1,
                    rel: 0,
                },
                events: {
                    'onReady': (event: { target: any }) => onReady(event.target),
                },
            });
        }
    }

    const timeoutId = setTimeout(createPlayer, stagger * 50); // 50ms delay between each player

    return () => {
      clearTimeout(timeoutId);
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [apiStatus, videoId, onReady, stagger]);

  return (
    <div className="w-full aspect-video">
      {!videoId && (
         <Card className="aspect-video flex items-center justify-center bg-card border-dashed h-full">
            <div className='text-center text-muted-foreground'>
                <VideoOff className="h-6 w-6 mx-auto mb-1"/>
                <p className="text-xs">No video</p>
            </div>
        </Card>
      )}
      {videoId && apiStatus !== 'ready' && <Skeleton className="w-full h-full" />}
      {videoId && apiStatus === 'ready' && (
        <Card className="w-full h-full overflow-hidden bg-black"><div ref={playerContainerRef} className="w-full h-full"></div></Card>
      )}
    </div>
  );
}

export const YouTubePlayer = memo(YouTubePlayerComponent);
