import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../api/bookings';

const allPossibleSlots = ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

export default function AdminSlotSettings() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [slots, setSlots] = useState([...allPossibleSlots]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dateCount, setDateCount] = useState(0);

  const handleStartDateChange = (e) => {
    const date = e.target.value;
    setStartDate(date);
    setError('');
    setSuccess('');
    calculateDateCount(date, endDate);
  };

  const handleEndDateChange = (e) => {
    const date = e.target.value;
    setEndDate(date);
    setError('');
    setSuccess('');
    calculateDateCount(startDate, date);
  };

  const calculateDateCount = (start, end) => {
    if (!start || !end) {
      setDateCount(0);
      return;
    }

    const startD = new Date(start);
    const endD = new Date(end);

    if (startD > endD) {
      setDateCount(0);
      return;
    }

    let count = 0;
    let current = new Date(startD);

    while (current <= endD) {
      const day = current.getDay();
      if (day !== 0 && day !== 6) {
        count++;
      }
      current.setDate(current.getDate() + 1);
    }

    setDateCount(count);
  };

  const toggleSlot = (slot) => {
    if (slots.includes(slot)) {
      setSlots(slots.filter(s => s !== slot));
    } else {
      setSlots([...slots, slot]);
    }
  };

  const getDateRange = () => {
    if (!startDate || !endDate) return [];

    const dates = [];
    const startD = new Date(startDate);
    const endD = new Date(endDate);
    let current = new Date(startD);

    while (current <= endD) {
      const day = current.getDay();
      if (day !== 0 && day !== 6) {
        const year = current.getFullYear();
        const month = String(current.getMonth() + 1).padStart(2, '0');
        const date = String(current.getDate()).padStart(2, '0');
        dates.push(`${year}-${month}-${date}`);
      }
      current.setDate(current.getDate() + 1);
    }

    return dates;
  };

  const handleSave = async () => {
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    if (slots.length === 0) {
      setError('Please select at least one slot');
      return;
    }

    const datesToUpdate = getDateRange();
    if (datesToUpdate.length === 0) {
      setError('Start date must be before or equal to end date');
      return;
    }

    try {
      setLoading(true);
      setError('');

      for (const date of datesToUpdate) {
        await bookingAPI.updateSlotConfig(date, slots);
      }

      setSuccess(`Slots updated for ${datesToUpdate.length} working days!`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.error || 'Failed to update slots');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 30);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Configure Time Slots for Multiple Days</h2>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          {success}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={handleStartDateChange}
            min={formatDate(today)}
            max={formatDate(maxDate)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={handleEndDateChange}
            min={formatDate(today)}
            max={formatDate(maxDate)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {dateCount > 0 && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Selected:</strong> {dateCount} working day{dateCount !== 1 ? 's' : ''} (weekends excluded)
          </p>
        </div>
      )}

      {(startDate && endDate) && (
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-3 text-gray-700">Available Slots</label>
          <p className="text-xs text-gray-500 mb-3">These slots will be set for all selected dates</p>
          <div className="space-y-2">
            {allPossibleSlots.map((slot) => (
              <label key={slot} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={slots.includes(slot)}
                  onChange={() => toggleSlot(slot)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="ml-3 text-gray-700">{slot}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {(startDate && endDate && dateCount > 0) && (
        <button
          onClick={handleSave}
          disabled={loading}
          className={`w-full py-2 font-semibold text-white rounded-lg transition ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Saving...' : `Save Slots for ${dateCount} Days`}
        </button>
      )}
    </div>
  );
}
