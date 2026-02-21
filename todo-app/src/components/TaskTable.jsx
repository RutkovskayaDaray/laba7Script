import TaskRow from "./TaskRow";

export default function TaskTable({ tasks, deleteTask, updateTask }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Описание</th>
          <th>Статус</th>
          <th>Дедлайн</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            updateTask={updateTask}
          />
        ))}
      </tbody>
    </table>
  );
}