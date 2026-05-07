import React from 'react';

export default function TimeSlotPicker({ selectedSlot, onSlotSelect, bookedSlots, allSlots }) {
  return (
    <div className="mb-6">
      <label className="block text-lg font-semibold mb-4 text-gray-800">Select Time Slot</label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {allSlots.map((slot) => (
          <button
            key={slot}
            onClick={() => !bookedSlots.includes(slot) && onSlotSelect(slot)}
            disabled={bookedSlots.includes(slot)}
            className={`py-3 px-4 rounded-lg font-medium transition-all ${
              selectedSlot === slot
                ? 'bg-blue-600 text-white shadow-lg'
                : bookedSlots.includes(slot)
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gray-100 text-gray-800 hover:bg-blue-100'
            }`}
          >
            {slot}
            {bookedSlots.includes(slot) && <span className="text-xs ml-1">(Booked)</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
