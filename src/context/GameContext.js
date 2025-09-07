import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [inventory, setInventory] = useState(() => {
    try {
      const raw = localStorage.getItem('game_inventory');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [flags, setFlags] = useState(() => {
    try {
      const raw = localStorage.getItem('game_flags');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Global timer (hidden start)
  const DEFAULT_DURATION_MINUTES = 120; // fixed to 120 minutes
  const [timerStarted, setTimerStarted] = useState(() => {
    try {
      const raw = localStorage.getItem('game_timer_started');
      return raw ? JSON.parse(raw) : false;
    } catch {
      return false;
    }
  });
  const [startTimestamp, setStartTimestamp] = useState(() => {
    try {
      const raw = localStorage.getItem('game_start_ts');
      return raw ? Number(raw) : null;
    } catch {
      return null;
    }
  });
  const [totalDurationMs, setTotalDurationMs] = useState(() => {
    try {
      const raw = localStorage.getItem('game_total_ms');
      return raw ? Number(raw) : DEFAULT_DURATION_MINUTES * 60 * 1000;
    } catch {
      return DEFAULT_DURATION_MINUTES * 60 * 1000;
    }
  });
  const [timerLocked, setTimerLocked] = useState(() => {
    try {
      const raw = localStorage.getItem('game_timer_lock');
      return raw ? JSON.parse(raw) : false;
    } catch {
      return false;
    }
  });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => (t + 1) % 1000000), 1000);
    return () => clearInterval(id);
  }, []);

  function addItem(item) {
    setInventory(prev => (prev.includes(item) ? prev : [...prev, item]));
  }

  function removeItem(item) {
    setInventory(prev => prev.filter(i => i !== item));
  }

  function setFlag(key, value = true) {
    setFlags(prev => ({ ...prev, [key]: value }));
  }

  function startTimer() {
    if (timerStarted || timerLocked) return;
    const now = Date.now();
    const duration = DEFAULT_DURATION_MINUTES * 60 * 1000;
    setStartTimestamp(now);
    setTotalDurationMs(duration);
    setTimerStarted(true);
    setTimerLocked(true);
  }

  // No reset allowed once locked; keep function for internal use if needed, but not exported
  function hardResetForDebug() {
    setStartTimestamp(null);
    setTimerStarted(false);
    setTotalDurationMs(DEFAULT_DURATION_MINUTES * 60 * 1000);
    setTimerLocked(false);
  }

  const elapsedMs = startTimestamp && timerStarted ? Math.max(0, Date.now() - startTimestamp) : 0;
  const remainingMs = timerStarted && startTimestamp ? Math.max(0, totalDurationMs - elapsedMs) : totalDurationMs;
  const isExpired = timerStarted && remainingMs <= 0;

  useEffect(() => {
    if (isExpired) {
      setFlag('game_over', true);
    }
  }, [isExpired]);

  // persistence
  useEffect(() => {
    try { localStorage.setItem('game_inventory', JSON.stringify(inventory)); } catch {}
  }, [inventory]);
  useEffect(() => {
    try { localStorage.setItem('game_flags', JSON.stringify(flags)); } catch {}
  }, [flags]);
  useEffect(() => {
    try { localStorage.setItem('game_timer_started', JSON.stringify(timerStarted)); } catch {}
  }, [timerStarted]);
  useEffect(() => {
    try { startTimestamp != null && localStorage.setItem('game_start_ts', String(startTimestamp)); } catch {}
  }, [startTimestamp]);
  useEffect(() => {
    try { localStorage.setItem('game_total_ms', String(totalDurationMs)); } catch {}
  }, [totalDurationMs]);
  useEffect(() => {
    try { localStorage.setItem('game_timer_lock', JSON.stringify(timerLocked)); } catch {}
  }, [timerLocked]);

  const value = useMemo(() => ({
    inventory,
    flags,
    addItem,
    removeItem,
    setFlag,
    // timer api
    timerStarted,
    startTimestamp,
    totalDurationMs,
    remainingMs,
    isExpired,
    startTimer,
    timerLocked,
    // hardResetForDebug not exported on purpose
  }), [inventory, flags, timerStarted, startTimestamp, totalDurationMs, remainingMs, isExpired, timerLocked]);

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}


