import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    onAdd({ title: title.trim(), description, dueDate, status: 'pending' });
    setTitle('');
    setDescription('');
    setDueDate('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div className="form-header-icon">📝</div>
        <div>
          <h3>Add a study item</h3>
          <p>Log an assignment, reading, or upcoming exam.</p>
        </div>
      </div>

      <label>Title</label>
      <input
        type="text"
        placeholder="e.g. Calculus II — Chapter 7 problem set"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Notes (optional)</label>
      <textarea
        placeholder="Pages, questions, prof notes..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="form-bottom">
        <div className="date-wrap">
          <label>Due date</label>
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <button type="submit" className="add-btn">+ Add to dashboard</button>
      </div>
    </form>
  );
}