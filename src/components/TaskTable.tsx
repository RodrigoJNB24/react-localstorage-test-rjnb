import { memo } from 'react';
import type { TaskTableProps } from '../models/types';
import RowTask from './RowTask';

const TaskTable = memo(
  ({ tasks, showCompleted = false, toggleTask }: TaskTableProps) => {
    const tableRows = (doneValue: boolean) =>
      tasks
        .filter(({ done }) => done === doneValue)
        .map(({ value, done }) => {
          return (
            <RowTask
              value={value}
              toggleTask={toggleTask}
              key={value}
              check={done}
            />
          );
        });

    return (
      <table className="flex flex-col justify-stretch items-center gap-2 border-collapse border border-gray-400">
        <thead>
          <tr>
            <td>
              <strong>Tasks</strong>
            </td>
          </tr>
        </thead>
        <tbody className="flex flex-col w-full text-slate-900 font-bold">
          {tableRows(showCompleted)}
        </tbody>
      </table>
    );
  },
);

export default TaskTable;
