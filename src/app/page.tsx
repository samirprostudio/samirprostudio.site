import { VideoDashboard } from '@/components/video-dashboard';
import { Video } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
          <Video className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">Video Dashboard</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <VideoDashboard />
      </main>
    </div>
  );
}
