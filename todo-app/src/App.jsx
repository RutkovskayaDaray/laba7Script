import { useState, useEffect } from "react";
import tasksData from "./data/tasks.json";
import { v4 as uuidv4 } from "uuid";
import TaskTable from "./components/TaskTable";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("Все задачи");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setTasks(tasksData);
  }, []);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: uuidv4() }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const updateTask = (id, field, value) => {
    if (!value) return;
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, [field]: value } : t
      )
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "Все задачи") return true;
    if (filter === "Активные задачи")
      return t.status === "Активная задача";
    if (filter === "Выполненные задачи")
      return (
        t.status === "Задача выполнена" ||
        t.status === "Задача отменена"
      );
  });

  return (
    <div className="app">
      <FilterBar filter={filter} setFilter={setFilter} />
      <TaskTable
        tasks={filteredTasks}
        deleteTask={deleteTask}
        updateTask={updateTask}
      />
      <button className="add-btn" onClick={() => setIsOpen(true)}>
        Добавить задачу
      </button>

      {isOpen && (
        <TaskForm
          onClose={() => setIsOpen(false)}
          addTask={addTask}
        />
      )}
    </div>
  );
}

export default App;