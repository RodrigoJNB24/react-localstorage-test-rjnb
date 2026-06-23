import { memo } from 'react';
import type { RowTaskProps } from '../models/types';

const RowTask = memo(({ value, check, toggleTask }: RowTaskProps) => {
  const decorationText = {
    textDecoration: check ? 'line-through' : 'none',
  };
  return (
    <tr className="flex odd:bg-slate-300 even:bg-slate-400">
      <td className="grow ml-1" style={decorationText}>
        {value}
      </td>

      <td>
        <input
          className="mr-1"
          name={value}
          type="checkbox"
          onChange={() => toggleTask(value)}
          checked={check}
        />
      </td>
    </tr>
  );
});

export default RowTask;
