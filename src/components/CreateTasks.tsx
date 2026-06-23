import { memo, useCallback, useState } from 'react';
import type {
  CreateTasksProps,
  HandleChangeEvent,
  HandleClickEvent,
} from '../models/types';

const CreateTasks = memo(({ updateList }: CreateTasksProps) => {
  const [task, setTask] = useState('');

  const handleClick = useCallback(
    (e: HandleClickEvent) => {
      e.preventDefault();
      if (task.length < 1) return;
      updateList({ value: task, done: false });
      setTask('');
    },
    [task],
  );

  const handleChange = (e: HandleChangeEvent) => {
    setTask(e.target.value);
  };

  return (
    <form className="flex gap-2 items-center mb-4">
      <input
        className="bg-slate-200 text-slate-900 p-1 rounded-xl text-center"
        type="text"
        onChange={handleChange}
        value={task}
      />
      <button
        className="cursor-pointer bg-slate-200 text-slate-900 border-slate-200 rounded-xl p-1 hover:bg-slate-300"
        onClick={handleClick}
      >
        Salvar
      </button>
    </form>
  );
});

export default CreateTasks;
