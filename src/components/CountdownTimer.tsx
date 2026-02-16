
"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
    targetDate: string;
    className?: string;
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
    const [timeLeft, setTimeLeft] = useState<{
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
    } | null>(null);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = +new Date(targetDate) - +new Date();

            if (difference > 0) {
                return {
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                };
            }
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        };

        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    if (!timeLeft) return null;

    return (
        <div className={cn("flex items-center gap-4 text-center", className)}>
            <div className="flex flex-col">
                <span className="text-2xl font-bold font-mono">{timeLeft.days}</span>
                <span className="text-xs uppercase text-muted-foreground">Days</span>
            </div>
            <span className="text-xl font-bold text-muted-foreground">:</span>
            <div className="flex flex-col">
                <span className="text-2xl font-bold font-mono">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase text-muted-foreground">Hours</span>
            </div>
            <span className="text-xl font-bold text-muted-foreground">:</span>
            <div className="flex flex-col">
                <span className="text-2xl font-bold font-mono">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase text-muted-foreground">Mins</span>
            </div>
            <span className="text-xl font-bold text-muted-foreground">:</span>
            <div className="flex flex-col">
                <span className="text-2xl font-bold font-mono">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="text-xs uppercase text-muted-foreground">Secs</span>
            </div>
        </div>
    );
}
