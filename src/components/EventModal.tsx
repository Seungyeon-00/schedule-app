import { useEffect, useState } from "react";
import type { ScheduleEventFormValues } from "../types/event";

type Mode = "create" | "edit";

type EventModalProps = {
  isOpen: boolean;
  mode: Mode;
  dateLabel: string;
  initialValues?: ScheduleEventFormValues;
  onClose: () => void;
  onSave: (values: ScheduleEventFormValues) => void;
  onDelete?: () => void;
};

const COLOR_PRESETS: { label: string; value: string }[] = [
  { label: "파랑", value: "#3b82f6" },
  { label: "보라", value: "#a855f7" },
  { label: "초록", value: "#22c55e" },
  { label: "주황", value: "#f97316" },
  { label: "빨강", value: "#ef4444" }
];

export function EventModal({ isOpen, mode, dateLabel, initialValues, onClose, onSave, onDelete }: EventModalProps) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [color, setColor] = useState(COLOR_PRESETS[0]?.value ?? "#3b82f6");
  const [memo, setMemo] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (mode === "edit" && initialValues) {
      setTitle(initialValues.title);
      setTime(initialValues.time ?? "");
      setColor(initialValues.color);
      setMemo(initialValues.memo ?? "");
    } else {
      setTitle("");
      setTime("");
      setColor(COLOR_PRESETS[0]?.value ?? "#3b82f6");
      setMemo("");
    }
  }, [isOpen, mode, initialValues]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      time: time || undefined,
      color,
      memo: memo.trim() || undefined
    });
  };

  const heading = mode === "create" ? "일정 추가" : "일정 수정";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="modal-header">
          <div>
            <div className="modal-title">{heading}</div>
            <div className="modal-date">{dateLabel}</div>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div>
            <div className="field-label">제목</div>
            <input
              className="field-input"
              type="text"
              placeholder="예: 회의, 병원, 약속"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <div className="field-label">시간 (선택)</div>
            <input
              className="field-input"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          <div>
            <div className="field-label">색상</div>
            <div className="chips-row">
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  className={`chip ${color === preset.value ? "chip-active" : ""}`}
                  onClick={() => setColor(preset.value)}
                >
                  <span className="color-dot" style={{ backgroundColor: preset.value }} />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="field-label">메모 (선택)</div>
            <textarea
              className="field-textarea"
              placeholder="간단한 메모를 남겨보세요."
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />
            <div className="helper-text">이 일정은 이 기기(localStorage)에만 저장됩니다.</div>
          </div>

          <div className="modal-footer">
            {mode === "edit" && onDelete && (
              <button type="button" className="danger-button" onClick={onDelete}>
                삭제
              </button>
            )}
            <button type="button" className="secondary-button" onClick={onClose}>
              취소
            </button>
            <button type="submit" className="save-button">
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

