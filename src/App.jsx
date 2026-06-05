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

  function handleToggleTask(id) {
    setTasksList(tasksList.map(task => task.id === id 
                                       ? {...task, isFinished: !task.isFinished}
                                       : task
    ));
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>
      <TaskInput onAdd={handleAddTask}/>
      <TaskList taskList={tasksList}
                onDelete={handleDeleteTask}
                onToggle={handleToggleTask}
      />
    </div>
  )
}

export default App
