import './index.css';

import { useCallback, useEffect, useState } from 'react';
import CreateTasks from './components/CreateTasks';
import TaskTable from './components/TaskTable';
import type { Task } from './models/types';
import VisibilityControl from './components/VisibilityControl';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showTasks, setShowTasks] = useState(false);

  const updateListTasks = useCallback(
    (task: Task) => {
      const isMatch = tasks.find((el) => el.value === task.value);
      if (isMatch) return;
      setTasks((prevTasks) => [...prevTasks, task]);
    },
    [tasks],
  );

  const handleDelete = useCallback(() => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.done !== true));
  }, []);

  const toggleTask = useCallback(
    (valueTask: string) => {
      const tasksNew = tasks.map((task) =>
        task.value === valueTask ? { ...task, done: !task.done } : task,
      );
      setTasks(tasksNew);
    },
    [tasks],
  );

  useEffect(() => {
    const jsonTasks = localStorage.getItem('Tasks') || '[]';
    console.log(jsonTasks);
    setTasks(JSON.parse(jsonTasks));
  }, []);

  useEffect(() => {
    if (tasks.length < 1) return;
    const saveTask = tasks.filter((task) => task.done !== true);
    localStorage.setItem('Tasks', JSON.stringify(saveTask));
  }, [tasks]);

  return (
    <div className="">
      <CreateTasks updateList={updateListTasks} />
      <TaskTable toggleTask={toggleTask} tasks={tasks} />

      <VisibilityControl
        clearTask={handleDelete}
        setShowTasks={setShowTasks}
        showTasks={showTasks}
      />
      {showTasks && (
        <TaskTable
          toggleTask={toggleTask}
          tasks={tasks}
          showCompleted={showTasks}
        />
      )}
    </div>
  );
}

export default App;
