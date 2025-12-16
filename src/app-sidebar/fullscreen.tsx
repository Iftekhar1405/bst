import { useState, useCallback, type MouseEvent } from "react";

export function useFullscreen() {
    const [isFullscreen, setIsFullscreen] = useState(false);

    const open = useCallback((element?: HTMLElement) => {
        const target = element || document.documentElement;
        target.requestFullscreen?.();
    }, []);

    const close = useCallback(() => {
        document.exitFullscreen?.();
    }, []);

    const toggle = useCallback((e: MouseEvent, element?: HTMLElement) => {
        e.stopPropagation()
        if (!document.fullscreenElement) open(element);
        else close();
    }, [open, close]);

    document.addEventListener("fullscreenchange", () => {
        setIsFullscreen(Boolean(document.fullscreenElement));
    });

    return { isFullscreen, open, close, toggle };
}
