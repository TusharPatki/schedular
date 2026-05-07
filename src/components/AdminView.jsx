import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../api/bookings';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminSlotSettings from './AdminSlotSettings';

const ADMIN_EMAILS = ['vaibhav@yaper.co', 'raghav@yaper.co', 'tushar@yaper.co'];

export default function AdminView() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-md mx-auto text-center py-12">
          <div className="bg-white rounded-lg shadow p-8">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
            <p className="text-gray-600 mb-6">You don't have permission to access the admin panel.</p>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Go to Booking
            </button>
          </div>
        </div>
      </div>
    );
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await bookingAPI.getAllBookings();
      setBookings(data);
    } catch (err) {
      setError(err.error || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (bookingId) => {
    try {
      await bookingAPI.updateBookingStatus(bookingId, 'approved');
      fetchBookings();
    } catch (err) {
      setError(err.error || 'Failed to approve booking');
    }
  };

  const handleReject = async (bookingId) => {
    try {
      await bookingAPI.updateBookingStatus(bookingId, 'rejected');
      fetchBookings();
    } catch (err) {
      setError(err.error || 'Failed to reject booking');
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Admin Panel</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Booking
          </button>
        </div>

        <div className="flex gap-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`py-3 px-6 font-semibold transition ${
              activeTab === 'bookings'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            All Bookings
          </button>
          <button
            onClick={() => setActiveTab('slots')}
            className={`py-3 px-6 font-semibold transition ${
              activeTab === 'slots'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Slot Settings
          </button>
        </div>

        {activeTab === 'bookings' && (
          <>
            {error && (
              <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
                <p className="mt-4 text-gray-600">Loading bookings...</p>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-600 text-lg">No bookings yet</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Slot</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Group</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking._id} className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-800">{booking.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-800">{booking.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-800">{booking.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-800">{booking.slot}</td>
                        <td className="px-6 py-4 text-sm text-gray-800">{booking.groupSize}</td>
                        <td className="px-6 py-4 text-sm">{getStatusBadge(booking.status)}</td>
                        <td className="px-6 py-4 text-sm">
                          {booking.status === 'pending' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleApprove(booking._id)}
                                className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleReject(booking._id)}
                                className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                          {booking.status !== 'pending' && (
                            <span className="text-gray-500 text-xs">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {activeTab === 'slots' && <AdminSlotSettings />}
      </div>
    </div>
  );
}
