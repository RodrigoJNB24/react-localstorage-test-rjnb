import type { VisibilityControlProps } from '../models/types';

export default function VisibilityControl({
  showTasks,
  setShowTasks,
  clearTask,
}: VisibilityControlProps) {
  
  const handleDelete = () => {
    if (window.confirm('Tem certeza que deseja excluir as tarefas completadas?')) clearTask();
    setShowTasks(false);
  };

  return (
    <div className='flex flex-row items-center my-3'>
      <input
        id="showTasksCompleted"
        type="checkbox"
        checked={showTasks}
        onChange={(e) => setShowTasks(e.target.checked)}
      />
      <label htmlFor="showTasksCompleted">Show Tasks Completed</label>

      <button className='ml-4 cursor-pointer border border-slate-400 p-2 rounded-xl hover:bg-slate-800' onClick={() => handleDelete()}>Excluir</button>
    </div>
  );
}
