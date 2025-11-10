'use client';

export default function MyQueueSummary({ tickets, onRemove, onClear }) {
  return (
    <div className="border-t pt-4">
      <h2 className="font-semibold text-xl mb-2">
        My Queue ({tickets.length})
      </h2>

      {tickets.length === 0 ? (
        <p className="text-gray-500">No tickets in queue.</p>
      ) : (
        <>
          <ul className="space-y-1">
            {tickets.map(t => (
              <li key={t.id} className="flex justify-between items-center">
                <span>{t.title}</span>
                <button
                  onClick={() => onRemove(t.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={onClear}
            className="mt-3 text-sm text-gray-600 hover:underline"
          >
            Clear Queue
          </button>
        </>
      )}
    </div>
  );
}
