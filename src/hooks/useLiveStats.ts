import { useState, useEffect } from 'react';

// Reference deployment timestamp: 2026-06-04T08:00:00.000Z (June 4, 2026, 1:30 PM local time)
const REF_TIMESTAMP = 1780560000000;
const START_PARTICIPANTS = 500;
const START_ENTRIES = 60000;
const RATE_PARTICIPANTS_PER_MIN = 2.5; // Increases by 2-3 per minute
const RATE_ENTRIES_PER_MIN = 300; // Average of 120 entries per new participant

export function useLiveStats() {
    const [stats, setStats] = useState({
        participants: START_PARTICIPANTS,
        entries: START_ENTRIES,
    });

    useEffect(() => {
        const calculateStats = () => {
            const now = Date.now();
            const elapsedMs = Math.max(0, now - REF_TIMESTAMP);
            const elapsedMins = elapsedMs / 60000;

            const currentParticipants = Math.floor(START_PARTICIPANTS + elapsedMins * RATE_PARTICIPANTS_PER_MIN);
            const currentEntries = Math.floor(START_ENTRIES + elapsedMins * RATE_ENTRIES_PER_MIN);

            setStats({
                participants: currentParticipants,
                entries: currentEntries,
            });
        };

        calculateStats();
        // Update statistics dynamically in real-time every 10 seconds
        const interval = setInterval(calculateStats, 10000);
        return () => clearInterval(interval);
    }, []);

    return stats;
}
