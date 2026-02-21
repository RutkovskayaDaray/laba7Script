import { useState } from "react";

export default function TaskForm({ addTask, onClose }) {
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Активная задача");
  const [deadline, setDeadline] = useState("");

  const getStatusClass = (statusValue) => {
    if (statusValue === "Активная задача") return "status-active";
    if (statusValue === "Задача выполнена") return "status-done";
    return "status-cancel";
  };

  const handleSubmit = () => {
    if (!description || !status || !deadline) {
      alert("Заполните все поля");
      return;
    }

    addTask({ description, status, deadline });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Добавить новую задачу</h2>

        <div className="form-row">
  <label>Описание</label>
  <input
    placeholder="Введите описание"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />
</div>

<div className="form-row">
  <label>Статус</label>
  <select
    value={status}
    className={`status ${getStatusClass(status)}`}
    onChange={(e) => setStatus(e.target.value)}
  >
    <option value="Активная задача">Активная задача</option>
    <option value="Задача выполнена">Задача выполнена</option>
    <option value="Задача отменена">Задача отменена</option>
  </select>
</div>

<div className="form-row">
  <label>Дедлайн</label>
  <input
    type="date"
    value={deadline}
    onChange={(e) => setDeadline(e.target.value)}
  />
</div>

        <button onClick={handleSubmit}>
          Создать задачу
        </button>

        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}