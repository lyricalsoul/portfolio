"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {PlayingAnimation} from "./playing";

export function NowPlaying({ initialTrack }: { initialTrack: any }) {
    const [track, setTrack] = useState(initialTrack);

    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                const response = await fetch("/api/playing");
                if (response.ok) {
                    const data = await response.json();
                    setTrack(data);
                }
            } catch (error) {
                console.error("Error fetching now playing data:", error);
            }
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    return (
        <div className="flex flex-col md:flex-row space-x-0 md:space-x-2 p-4 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-100 dark:border-neutral-900">
            <div className="w-[120px] tabular-nums">
                <Image
                    src={track.cover}
                    alt="cover"
                    width={200}
                    height={200}
                    className="rounded-lg"
                />
            </div>
            <div className="flex flex-col ml-0 md:ml-2 mt-3 md:mt-0">
                <div className="flex items-center space-x-2">
                    {track.nowPlaying && <PlayingAnimation />}
                    <p className="text-neutral-600 dark:text-neutral-400">
                        I {track.nowPlaying ? "am" : "was"} listening to...
                    </p>
                </div>
                <div className="mt-2 mb-2">
                    <p className="text-neutral-900 dark:text-neutral-100 tracking-tight text-lg font-bold">
                        {track.title}
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400">
                        {track.artist}
                    </p>
                </div>
                {track.album && <p className="italic">{track.album}</p>}
            </div>
        </div>
    );
}