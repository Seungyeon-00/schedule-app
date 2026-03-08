export type ScheduleEvent = {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  title: string;
  /** HH:mm (24h), optional */
  time?: string;
  color: string;
  memo?: string;
};

export type ScheduleEventFormValues = {
  title: string;
  time?: string;
  color: string;
  memo?: string;
};

