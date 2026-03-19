import { useState } from 'react';
import type { Difficulty } from '../../types';
import { useApp } from '../../context/AppContext';
import { getToday } from '../../utils/dates';
import { Plus } from 'lucide-react';

export default function PracticeEntryForm() {
  const { topics, addEntry } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    problemName: '',
    url: '',
    difficulty: 'medium' as Difficulty,
    categoryId: topics[0]?.id || '',
    date: getToday(),
    timeSpentMinutes: 30,
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.problemName.trim()) return;
    addEntry(form);
    setForm({ problemName: '', url: '', difficulty: 'medium', categoryId: topics[0]?.id || '', date: getToday(), timeSpentMinutes: 30, notes: '' });
    setOpen(false);
  };

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
        <Plus size={16} /> Add Problem
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          value={form.problemName}
          onChange={e => setForm(f => ({ ...f, problemName: e.target.value }))}
          placeholder="Problem name *"
          required
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          value={form.url}
          onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
          placeholder="URL (optional)"
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={form.difficulty}
          onChange={e => setForm(f => ({ ...f, difficulty: e.target.value as Difficulty }))}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <select
          value={form.categoryId}
          onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {topics.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input
          type="date"
          value={form.date}
          onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          value={form.timeSpentMinutes}
          onChange={e => setForm(f => ({ ...f, timeSpentMinutes: Number(e.target.value) }))}
          min={1}
          placeholder="Time (min)"
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <textarea
        value={form.notes}
        onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
        placeholder="Notes (optional)"
        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 h-16 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Save</button>
        <button type="button" onClick={() => setOpen(false)} className="text-slate-500 px-4 py-2 rounded-lg text-sm hover:bg-slate-100">Cancel</button>
      </div>
    </form>
  );
}
