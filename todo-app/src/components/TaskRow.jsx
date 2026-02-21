import { useState } from "react";

export default function TaskRow({ task, deleteTask, updateTask }) {
  const [editField, setEditField] = useState(null);
  const [tempStatus, setTempStatus] = useState(task.status);

  const getStatusClass = (status) => {
    if (status === "Активная задача") return "status-active";
    if (status === "Задача выполнена") return "status-done";
    return "status-cancel";
  };

  // Проверка: просрочен ли дедлайн
  const isDeadlineOverdue = () => {
    if (!task.deadline) return false;

    const today = new Date();
    const deadlineDate = new Date(task.deadline);

    // убираем время, сравниваем только даты
    today.setHours(0, 0, 0, 0);
    deadlineDate.setHours(0, 0, 0, 0);

    return (
      deadlineDate < today &&
      task.status === "Активная задача"
    );
  };

  const handleBlur = (field, value) => {
    updateTask(task.id, field, value);
    setEditField(null);
  };

  return (
    <tr>
      <td onClick={() => setEditField("description")}>
        {editField === "description" ? (
          <input
            autoFocus
            defaultValue={task.description}
            onBlur={(e) =>
              handleBlur("description", e.target.value)
            }
          />
        ) : (
          task.description
        )}
      </td>

      <td onClick={() => setEditField("status")}>
        {editField === "status" ? (
          <select
            autoFocus
            value={tempStatus}
            className={`status ${getStatusClass(tempStatus)}`}
            onChange={(e) => setTempStatus(e.target.value)}
            onBlur={(e) =>
              handleBlur("status", e.target.value)
            }
          >
            <option value="Активная задача">
              Активная задача
            </option>
            <option value="Задача выполнена">
              Задача выполнена
            </option>
            <option value="Задача отменена">
              Задача отменена
            </option>
          </select>
        ) : (
          <span
            className={`status ${getStatusClass(task.status)}`}
          >
            {task.status}
          </span>
        )}
      </td>

      <td
        onClick={() => setEditField("deadline")}
        style={{
          color: isDeadlineOverdue() ? "red" : "inherit",
          fontWeight: isDeadlineOverdue() ? "600" : "normal",
        }}
      >
        {editField === "deadline" ? (
          <input
            type="date"
            autoFocus
            defaultValue={task.deadline}
            onBlur={(e) =>
              handleBlur("deadline", e.target.value)
            }
          />
        ) : (
          task.deadline
        )}
      </td>

      <td>
        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          🗑
        </button>
      </td>
    </tr>
  );
}