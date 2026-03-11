'use client';

import { useState, useRef } from 'react';
import { Play } from 'lucide-react';

interface TestimonialVideoProps {
    videoId: string;
    thumbnailUrl?: string;
}

export default function TestimonialVideo({ videoId, thumbnailUrl }: TestimonialVideoProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Use YouTube thumbnail if no custom one is provided
    const thumbnail = thumbnailUrl || `https://img.youtube.com/vi/${videoId}/0.jpg`;

    const handlePlay = () => {
        setIsPlaying(true);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full bg-zinc-950 rounded-2xl overflow-hidden cursor-pointer group"
            onClick={() => setIsPlaying(!isPlaying)}
        >
            {!isPlaying ? (
                <>
                    {/* Thumbnail */}
                    <img
                        src={thumbnail}
                        alt="Depoimento"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />
                    {/* Custom play button */}
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        <div className="w-10 h-10 md:w-20 md:h-20 rounded-full bg-yellow-500/90 backdrop-blur-sm flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.4)] group-hover:scale-110 group-hover:bg-yellow-500 transition-all duration-300 pointer-events-auto">
                            <Play className="w-4 h-4 md:w-9 md:h-9 text-zinc-950 ml-0.5 md:ml-1" fill="currentColor" />
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* YouTube iframe with all branding hidden */}
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0&showinfo=0&controls=0&iv_load_policy=3&disablekb=1&playsinline=1&loop=1&playlist=${videoId}`}
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ border: 'none' }}
                    />
                    {/* CSS overlay to hide YouTube logo watermark at bottom-right */}
                    <div className="absolute bottom-0 right-0 w-[120px] h-[40px] bg-zinc-950 z-10 pointer-events-none" />
                    {/* Hide top-right YouTube button */}
                    <div className="absolute top-0 right-0 w-[80px] h-[40px] bg-zinc-950 z-10 pointer-events-none" />
                </>
            )}
        </div>
    );
}
