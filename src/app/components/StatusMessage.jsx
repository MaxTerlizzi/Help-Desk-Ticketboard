'use client';

export default function StatusMessage({ type }) {
  const messages = {
    loading: 'Loading…',
    error: 'Unable to load tickets.',
    empty: 'No tickets match your filters.',
  };
  return (
    <div className="text-center py-8 text-gray-500">{messages[type]}</div>
  );
}
