import image from '/favicon_io/android-chrome-512x512.png'
import notificationSound from '/notification-sound/notification.mp3'

export const showBrowserNotification = (title: string, body: string) => {
    if (!("Notification" in window)) return; // browser doesn't support

    if (Notification.permission === "granted") {
        new Notification(title, {
            body,
            icon: image,
        });
        new Audio(notificationSound).play();
    }
};
