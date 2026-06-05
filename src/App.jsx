import './App.css'
import TaskInput from './TaskInput'
import { useState } from 'react'
import TaskList from './TaskList';

function App() {
  const [tasksList, setTasksList] = useState([]);

  function handleAddTask(taskText) {
    if (taskText) {
      setTasksList([...tasksList, { id: Date.now(), task: taskText, isFinished: false}]);
    }
  }

  function handleDeleteTask(id) {
    setTasksList(tasksList.filter(task => task.id !== id));
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>
      <TaskInput onAdd={handleAddTask}/>
      <TaskList taskList={tasksList}
                onDelete={handleDeleteTask}
      />
    </div>
  )
}

export default App
