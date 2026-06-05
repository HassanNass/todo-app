import './App.css'
import TaskInput from './TaskInput'
import { useState } from 'react'

function App() {
  const [taskList, setTaskList] = useState([]);

  function handleAddTask(taskText) {
    if (taskText) {
      setTaskList([...taskList, { id: Date.now(), task: taskText, isFinished: false}]);
    }
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>
      <TaskInput onAdd={handleAddTask}/>
    </div>
  )
}

export default App
