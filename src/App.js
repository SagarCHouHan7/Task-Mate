
import {Header} from './components/Header'
import {AddTask} from './components/AddTask'
import {ShowTask} from './components/ShowTask'
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const[theme , setTheme] = useState(JSON.parse(localStorage.getItem("theme")) || 'g1')
  const[count, setCount] = useState(0)
  const[newTask , setNewTask] = useState({})
  const[taskList , setTaskList] = useState(JSON.parse(localStorage.getItem("taskList")) || [])

  useEffect(()=>{
    localStorage.setItem("taskList" , JSON.stringify(taskList))
  }, [taskList])

  useEffect(()=>{
    localStorage.setItem("theme" , JSON.stringify(theme))
  },[theme])
  return (
    <div className={`App ${theme}`}>
     <Header setTheme = {setTheme} />
     <AddTask
      taskList={taskList} setTaskList={setTaskList}
      count={count} setCount={setCount}
      newTask={newTask} setNewTask={setNewTask} 
    />
     <ShowTask 
     taskList={taskList} setTaskList={setTaskList} 
     count={count} setCount={setCount}
     newTask={newTask} setNewTask={setNewTask}
     />
    </div>
  );
}

export default App;
