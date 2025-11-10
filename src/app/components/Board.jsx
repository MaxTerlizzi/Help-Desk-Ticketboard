'use client';

import { useState, useEffect, useMemo } from 'react';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import TicketList from './TicketList';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';

export default function Board() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');
  const [queue, setQueue] = useState({});

  // Fetch tickets
  useEffect(() => {
    async function loadTickets() {
      try {
        const res = await fetch('/api/tickets');
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        setTickets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadTickets();
  }, []);

  // Simulate live updates
  useEffect(() => {
    if (!tickets.length) return;

    const interval = setInterval(() => {
      setTickets(prev => {
        const updated = [...prev];
        const randomIndex = Math.floor(Math.random() * updated.length);
        const ticket = { ...updated[randomIndex] };

        const statuses = ['Open', 'In Progress', 'On Hold', 'Resolved'];
        const priorities = ['Low', 'Medium', 'High', 'Critical'];

        if (Math.random() > 0.5) {
          const next = statuses[(statuses.indexOf(ticket.status) + 1) % statuses.length];
          ticket.status = next;
        } else {
          const next = priorities[(priorities.indexOf(ticket.priority) + 1) % priorities.length];
          ticket.priority = next;
        }

        ticket.updatedAt = new Date().toISOString();
        updated[randomIndex] = ticket;
        return updated;
      });
    }, Math.random() * 4000 + 6000);

    return () => clearInterval(interval);
  }, [tickets]);

  // Derived visible tickets
  const visibleTickets = useMemo(() => {
    return tickets.filter(t => {
      const matchStatus = filters.status === 'All' || t.status === filters.status;
      const matchPriority = filters.priority === 'All' || t.priority === filters.priority;
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      return matchStatus && matchPriority && matchSearch;
    });
  }, [tickets, filters, search]);

  // Handlers
  const handleAddToQueue = id =>
    setQueue(q => (q[id] ? q : { ...q, [id]: true }));

  const handleRemoveFromQueue = id => {
    setQueue(q => {
      const copy = { ...q };
      delete copy[id];
      return copy;
    });
  };

  const handleClearQueue = () => setQueue({});

  // Conditional render states
  if (loading) return <StatusMessage type="loading" />;
  if (error) return <StatusMessage type="error" />;
  if (!visibleTickets.length) return <StatusMessage type="empty" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <StatusFilter
          value={filters.status}
          onChange={val => setFilters(f => ({ ...f, status: val }))}
        />
        <PriorityFilter
          value={filters.priority}
          onChange={val => setFilters(f => ({ ...f, priority: val }))}
        />
        <SearchBox value={search} onChange={setSearch} />
      </div>

      <TicketList
        tickets={visibleTickets}
        queue={queue}
        onAddToQueue={handleAddToQueue}
      />

      <MyQueueSummary
        tickets={tickets.filter(t => queue[t.id])}
        onRemove={handleRemoveFromQueue}
        onClear={handleClearQueue}
      />
    </div>
  );
}
