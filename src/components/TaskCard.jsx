export default function TaskCard({ task, onToggle, onDelete }) {
  const isCompleted = task.status === 'completed';
  const isOverdue = !isCompleted && task.dueDate && new Date(task.dueDate) < new Date();

  const getBadge = () => {
    if (isCompleted) return { text: 'Completed', cls: 'completed' };
    if (isOverdue) return { text: 'Overdue', cls: 'overdue' };
    return { text: 'Pending', cls: 'pending' };
  };

  const badge = getBadge();
  const id = task._id || task.id;

  const formatDate = (d) => {
    if (!d) return 'No date';
    const date = new Date(d);
    return date.toLocaleDateString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric'
    }) + ' · ' + date.toLocaleTimeString('en-US', {
      hour: 'numeric', minute: '2-digit'
    });
  };

  return (
    <div className="task-card">
      <span className={`task-badge ${badge.cls}`}>● {badge.text}</span>
      <h4>{task.title}</h4>
      {task.description && <div className="desc">{task.description}</div>}
      <div className="due">🕐 {formatDate(task.dueDate)}</div>
      {isOverdue && (
        <div className="overdue-msg">⚠ This task is past due!</div>
      )}
      <div className="task-actions">
        <button className="action-btn" onClick={() => onToggle(id)}>
          ↩ {isCompleted ? 'Mark pending' : 'Mark complete'}
        </button>
        <button className="delete-btn" onClick={() => onDelete(id)}>🗑</button>
      </div>
    </div>
  );
}