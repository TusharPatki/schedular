import React from 'react';

export default function DatePicker({ selectedDate, onDateSelect }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isWorkingDay = (date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6;
  };

  const getNext7WorkingDays = () => {
    const days = [];
    let current = new Date(today);
    while (days.length < 7) {
      if (isWorkingDay(current)) {
        days.push(new Date(current));
      }
      current.setDate(current.getDate() + 1);
    }
    return days;
  };

  const workingDays = getNext7WorkingDays();
  const maxDate = workingDays[workingDays.length - 1];

  const handleDateChange = (e) => {
    const dateString = e.target.value;
    if (dateString) {
      const selectedDate = new Date(dateString + 'T00:00:00');
      if (isWorkingDay(selectedDate)) {
        onDateSelect(selectedDate);
      }
    }
  };

  const formatDateForInput = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="mb-6">
      <label className="block text-lg font-semibold mb-3 text-gray-800">Select Date (Mon-Fri only)</label>
      <input
        type="date"
        value={formatDateForInput(selectedDate)}
        onChange={handleDateChange}
        min={formatDateForInput(today)}
        max={formatDateForInput(maxDate)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <p className="text-xs text-gray-500 mt-2">Available: Next 7 working days (weekends excluded)</p>
    </div>
  );
}
