import React from 'react';

const AdminPage = () => {
  const events = [
    {
      id: 1,
      title: 'Sample Event 1',
      date: '2026-02-14',
      status: 'Pending',
    },
    {
      id: 2,
      title: 'Sample Event 2',
      date: '2026-02-20',
      status: 'Approved',
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-4xl font-bold text-center text-pink-700 mb-8">Admin Dashboard</h1>
      <div className="overflow-x-auto">
        <table className="table-auto w-full bg-white shadow-md rounded-lg">
          <thead>
            <tr className="bg-pink-100">
              <th className="px-4 py-2">Event ID</th>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id} className="hover:bg-pink-50">
                <td className="border px-4 py-2 text-center">{event.id}</td>
                <td className="border px-4 py-2">{event.title}</td>
                <td className="border px-4 py-2 text-center">{event.date}</td>
                <td className="border px-4 py-2 text-center">{event.status}</td>
                <td className="border px-4 py-2 text-center">
                  <button className="bg-green-500 text-white px-3 py-1 rounded mr-2 hover:bg-green-600">Approve</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;