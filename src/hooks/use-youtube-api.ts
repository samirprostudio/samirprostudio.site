"use client";

import { useState, useEffect } from 'react';

type ApiStatus = 'unloaded' | 'loading' | 'ready' | 'error';

let apiStatus: ApiStatus = typeof window === 'undefined' ? 'unloaded' : (window.YT && window.YT.Player ? 'ready' : 'unloaded');
let loadingPromise: Promise<void> | null = null;

const loadYouTubeApi = () => {
  if (apiStatus === 'unloaded') {
    apiStatus = 'loading';
    loadingPromise = new Promise<void>((resolve, reject) => {
      if (typeof window !== 'undefined') {
        // @ts-ignore
        window.onYouTubeIframeAPIReady = () => {
          apiStatus = 'ready';
          resolve();
        };
        
        const script = document.createElement('script');
        script.src = "https://www.youtube.com/iframe_api";
        script.onerror = () => {
          apiStatus = 'error';
          reject();
        };
        document.body.appendChild(script);
      }
    });
  }
  return loadingPromise;
};

export function useYouTubeApi() {
  const [status, setStatus] = useState<ApiStatus>(apiStatus);

  useEffect(() => {
    if (status === 'unloaded') {
        setStatus('loading');
        loadYouTubeApi()
            ?.then(() => setStatus('ready'))
            ?.catch(() => setStatus('error'));
    }
  }, [status]);

  return status;
}
