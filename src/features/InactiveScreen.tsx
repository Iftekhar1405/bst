import { Building2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from '~/components/ui/badge';
import { Card, CardContent } from '~/components/ui/card';

export default function InactivityScreen() {
    const [showScreen, setShowScreen] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Function to reset timer
    const resetTimer = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setShowScreen(false);
        timeoutRef.current = setTimeout(() => {
            setShowScreen(true);
        }, 1 * 5 * 1000); // 5 seconds of inactivity
    };

    useEffect(() => {
        resetTimer(); // start the timer on mount

        const activityEvents = ["mousemove", "keydown", "touchstart"];

        activityEvents.forEach(event =>
            window.addEventListener(event, resetTimer)
        );

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            activityEvents.forEach(event =>
                window.removeEventListener(event, resetTimer)
            );
        };
    }, []);

    return (
        <>
            {showScreen && (
                <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col z-50">
                    {/* Top Menu Bar */}
                    <div className="flex justify-between items-center px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                                <Building2 className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-lg font-medium text-gray-900">TechCorp Solutions</span>
                        </div>

                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                            {new Date().toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric'
                            })}
                        </Badge>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex items-center justify-center px-8 py-12">
                        <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl">
                            {/* Main Clock */}
                            <div className="flex-1">
                                <ClockDisplay />
                            </div>
                        </div>
                    </div>


                    {/* Bottom Status Bar */}
                    <div className="px-6 py-4 bg-white/80 backdrop-blur-md border-t border-gray-200/50">
                        <div className="flex justify-center items-center">
                            <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                                Click anywhere or press any key to continue
                            </Badge>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

function ClockDisplay() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour12: true,
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const [currentTime, period] = formatTime(time).split(' ');

    return (
        <Card className="bg-white/60 backdrop-blur-md border-gray-200/50 shadow-lg">
            <CardContent className="p-12">
                <div className="space-y-6">
                    <div className="flex items-baseline justify-center space-x-3">
                        <h1 className="text-9xl font-thin text-gray-900 tracking-tight">
                            {currentTime}
                        </h1>
                        <Badge variant="secondary" className="text-2xl px-3 py-1 bg-blue-50 text-blue-700 border-blue-200">
                            {period}
                        </Badge>
                    </div>
                    <p className="text-2xl text-gray-600 font-light">
                        {formatDate(time)}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}