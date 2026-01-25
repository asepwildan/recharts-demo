import { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import "react-day-picker/dist/style.css";
import "./DateRangePicker.css";

export default function DateRangePicker({ onApply, onCancel }) {
  const [range, setRange] = useState({
    from: undefined,
    to: undefined,
  });
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const today = new Date();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleApply = () => {
    if (range?.from && range?.to) {
      onApply?.(range);
      setIsOpen(false);
    }
  };

  const handleCancel = () => {
    setRange({ from: undefined, to: undefined });
    onCancel?.();
    setIsOpen(false);
  };

  const formatDisplayDate = () => {
    if (range?.from && range?.to) {
      return `${format(range.from, "MMM d, yyyy")} - ${format(range.to, "MMM d, yyyy")}`;
    }

    return "Select date range";
  };

  return (
    <div className="date-range-picker" ref={dropdownRef}>
      {" "}
      {/* tambahkan ref di sini */}
      {/* Pill Button Display */}
      <button className="date-display-pill" onClick={() => setIsOpen(!isOpen)}>
        <svg
          className="calendar-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span className="select-display-default">{formatDisplayDate()}</span>
      </button>
      {/* Calendar Dropdown */}
      {isOpen && (
        <div className="calendar-dropdown">
          <DayPicker
            mode="range"
            selected={range}
            onSelect={(newRange) => {
              setRange(newRange || { from: undefined, to: undefined });
            }}
            showOutsideDays
            locale={id}
            disabled={{ after: today }}
            modifiers={{
              today: today,
            }}
            modifiersClassNames={{
              today: "my-today",
            }}
            classNames={{
              months: "rdp-months",
              month: "rdp-month",
              caption: "rdp-caption",
              caption_label: "rdp-caption-label",
              nav: "rdp-nav",
              nav_button: "rdp-nav-button",
              nav_button_previous: "rdp-nav-button-prev",
              nav_button_next: "rdp-nav-button-next",
              table: "rdp-table",
              head_row: "rdp-head-row",
              head_cell: "rdp-head-cell",
              row: "rdp-row",
              cell: "rdp-cell",
              day: "rdp-day",
              day_selected: "rdp-day-selected",
              day_today: "rdp-day-today",
              day_outside: "rdp-day-outside",
              day_range_start: "rdp-day-range-start",
              day_range_end: "rdp-day-range-end",
              day_range_middle: "rdp-day-range-middle",
            }}
          />

          {/* Action Buttons */}
          <div className="calendar-actions">
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
            <button
              className="btn-apply"
              onClick={handleApply}
              disabled={!range?.from || !range?.to}
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
