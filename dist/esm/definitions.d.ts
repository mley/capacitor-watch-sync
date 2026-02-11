export interface WatchStatus {
    /** if iPhone supports Apple Watch */
    isSupported: boolean;
    /** if iPhone is paired with Apple Watch */
    isPaired: boolean;
    /** if our watch app is installed on Apple Watch */
    isWatchAppInstalled: boolean;
}
export interface WatchSyncPlugin {
    pushDataToWatch(data: object): Promise<void>;
    checkWatchStatus(): Promise<WatchStatus>;
    /**
     * Open the Apple Watch app on iOS, so user can install our watch app.
     */
    openWatchApp(): Promise<void>;
}
