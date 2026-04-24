import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import AuthForm from './components/AuthForm';
import { getTasks, addTask, deleteTask, updateTask, loginUser, registerUser, logoutUser, getStoredUser } from './api';
import './index.css';

export default function App() {
  const [user, setUser] = useState(getStoredUser());
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadTasks();
    else setLoading(false);
  }, [user]);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleAuth(isLogin, { name, email, password }) {
    if (isLogin) {
      const data = await loginUser(email, password);
      setUser(data.user);
    } else {
      const data = await registerUser(name, email, password);
      setUser(data.user);
    }
  }

  function handleLogout() {
    logoutUser();
    setUser(null);
    setTasks([]);
  }

  async function handleAdd(newTask) {
    try {
      const created = await addTask(newTask);
      setTasks([...tasks, created]);
    } catch (error) {
      console.error('Failed to add task:', error);
      alert('Failed to add task. Make sure backend is running!');
    }
  }

  async function handleToggle(id) {
    const task = tasks.find(t => (t._id || t.id) === id);
    if (!task) return;
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const updated = await updateTask(id, { status: newStatus });
      setTasks(tasks.map(t => (t._id || t.id) === id ? updated : t));
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => (t._id || t.id) !== id));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  }

  // Show login/register if not authenticated
  if (!user) {
    return <AuthForm onAuth={handleAuth} />;
  }

  const pending = tasks.filter(t => t.status === 'pending');
  const completed = tasks.filter(t => t.status === 'completed');

  return (
    <div>
      <Header tasks={tasks} user={user} onLogout={handleLogout} />

      <div className="main-content">
        <div className="container">
          <TaskForm onAdd={handleAdd} />

          <div className="section-header">
            <h2>On your plate</h2>
            <span>{pending.length} items</span>
          </div>

          {loading ? (
            <div className="loading">Loading tasks...</div>
          ) : pending.length === 0 ? (
            <div className="empty-state">
              <div className="icon">✨</div>
              <h4>All clear for now</h4>
              <p>Add an assignment above to start tracking deadlines.</p>
            </div>
          ) : (
            <div className="tasks-grid">
              {pending.map(task => (
                <TaskCard key={task._id || task.id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
              ))}
            </div>
          )}

          <div className="section-header">
            <h2>Recently finished</h2>
            <span>{completed.length} items</span>
          </div>

          {completed.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📭</div>
              <h4>Nothing completed yet</h4>
              <p>Mark tasks as complete and they'll show up here.</p>
            </div>
          ) : (
            <div className="tasks-grid">
              {completed.map(task => (
                <TaskCard key={task._id || task.id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>

      <footer>Built for focused students · StudySync</footer>
    </div>
  );
}