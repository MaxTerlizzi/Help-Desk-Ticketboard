'use client';

export default function SearchBox({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search..."
      className="border p-2 rounded flex-1"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}
