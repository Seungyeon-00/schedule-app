import { useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { EventModal } from "./components/EventModal";
import { useSchedule } from "./hooks/useSchedule";
import type { ScheduleEvent } from "./types/event";

type ModalState =
  | { open: false }
  | { open: true; mode: "create"; date: string }
  | { open: true; mode: "edit"; eventId: string };

function formatDateLabel(dateStr: string) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function App() {
  const { events, addEvent, updateEvent, deleteEvent } = useSchedule();
  const [modalState, setModalState] = useState<ModalState>({ open: false });

  const handleDateClick = (arg: any) => {
    setModalState({
      open: true,
      mode: "create",
      date: arg.dateStr
    });
  };

  const handleEventClick = (arg: any) => {
    const id = arg?.event?.id as string | undefined;
    if (!id) return;
    setModalState({
      open: true,
      mode: "edit",
      eventId: id
    });
  };

  const closeModal = () => setModalState({ open: false });

  const editingEvent: ScheduleEvent | null = useMemo(() => {
    if (!modalState.open || modalState.mode !== "edit") return null;
    return events.find((event) => event.id === modalState.eventId) ?? null;
  }, [events, modalState]);

  const handleSave = (values: { title: string; time?: string; color: string; memo?: string }) => {
    if (!modalState.open) return;

    if (modalState.mode === "create") {
      addEvent(modalState.date, values);
    } else if (modalState.mode === "edit" && editingEvent) {
      updateEvent(editingEvent.id, values);
    }
    closeModal();
  };

  const handleDelete = () => {
    if (!modalState.open || modalState.mode !== "edit" || !editingEvent) return;
    deleteEvent(editingEvent.id);
    closeModal();
  };

  const calendarEvents = events.map((event) => ({
    id: event.id,
    title: event.title,
    start: event.time ? `${event.date}T${event.time}` : event.date,
    allDay: !event.time,
    backgroundColor: event.color,
    borderColor: event.color
  }));

  const isModalOpen = modalState.open;
  const modalMode = modalState.open ? modalState.mode : "create";
  const dateForLabel =
    modalState.open && modalState.mode === "create"
      ? modalState.date
      : editingEvent
        ? editingEvent.date
        : "";

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <h1 className="app-title">일정관리</h1>
        </div>
      </header>

      <main className="app-main">
        <div className="app-shell">
          <section className="calendar-card">
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              eventDisplay="block"
              headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: ""
              }}
              height="auto"
              fixedWeekCount={false}
              firstDay={0}
              dayMaxEvents={3}
              dateClick={handleDateClick}
              eventClick={handleEventClick}
              events={calendarEvents}
            />
          </section>
        </div>
      </main>

      <EventModal
        isOpen={isModalOpen}
        mode={modalMode}
        dateLabel={dateForLabel ? formatDateLabel(dateForLabel) : ""}
        initialValues={
          editingEvent
            ? {
                title: editingEvent.title,
                time: editingEvent.time,
                color: editingEvent.color,
                memo: editingEvent.memo
              }
            : undefined
        }
        onClose={closeModal}
        onSave={handleSave}
        onDelete={modalMode === "edit" ? handleDelete : undefined}
      />
    </div>
  );
}

export default App;