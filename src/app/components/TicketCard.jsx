'use client';

export default function TicketCard({ ticket, inQueue, onAdd }) {
  return (
    <div className="border rounded p-4 shadow-sm bg-white">
      <h3 className="font-semibold text-lg">{ticket.title}</h3>
      <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
      <p><strong>Status:</strong> {ticket.status}</p>
      <p><strong>Priority:</strong> {ticket.priority}</p>
      <p><strong>Assignee:</strong> {ticket.assignee}</p>
      <p className="text-xs text-gray-500 mt-1">
        Updated: {new Date(ticket.updatedAt).toLocaleString()}
      </p>
      <button
        disabled={inQueue}
        onClick={onAdd}
        className={`mt-3 px-3 py-1 rounded text-white ${
          inQueue ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {inQueue ? 'In My Queue' : 'Add to My Queue'}
      </button>
    </div>
  );
}
