import React, { useState, useEffect } from "react";

const OnlineStatus = () => {
  // Step 1: Track whether user is online
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Step 2: Listen for connection changes
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Step 3: Cleanup listeners
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div>
      {isOnline ? (
        <h2 style={{ color: "green" }}>You are online</h2>
      ) : (
        <h2 style={{ color: "red" }}>You are offline</h2>
      )}
    </div>
  );
};

export default OnlineStatus;
