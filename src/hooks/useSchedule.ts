import { useCallback, useEffect, useState } from "react";
import type { ScheduleEvent, ScheduleEventFormValues } from "../types/event";

const STORAGE_KEY = "schedule-events-v1";

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadFromStorage(): ScheduleEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ScheduleEvent[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveToStorage(events: ScheduleEvent[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // ignore storage errors
  }
}

export const useSchedule = () => {
  const [events, setEvents] = useState<ScheduleEvent[]>([]);

  useEffect(() => {
    setEvents(loadFromStorage());
  }, []);

  useEffect(() => {
    saveToStorage(events);
  }, [events]);

  const addEvent = useCallback((date: string, values: ScheduleEventFormValues) => {
    setEvents((prev) => [
      ...prev,
      {
        id: createId(),
        date,
        title: values.title,
        time: values.time || undefined,
        color: values.color,
        memo: values.memo || undefined
      }
    ]);
  }, []);

  const updateEvent = useCallback((id: string, values: ScheduleEventFormValues) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? {
              ...event,
              title: values.title,
              time: values.time || undefined,
              color: values.color,
              memo: values.memo || undefined
            }
          : event
      )
    );
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  }, []);

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent
  };
};

