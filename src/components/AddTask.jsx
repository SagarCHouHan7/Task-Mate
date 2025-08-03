
export const AddTask = ({taskList , setTaskList , count , setCount, newTask, setNewTask}) => {
  
  const submitHandler = (event)=>{
    event.preventDefault()

    if(!newTask.name || newTask.name.trim() === ''){
      alert("Task should not be empty");
      return
    }

    if(newTask.id){
      const date = new Date()
      let updatedTaskList = taskList.map((task)=>(
        task.id === newTask.id ? {id : newTask.id, name : newTask.name, time : `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`} : task 
      ))
    setTaskList(updatedTaskList)
    setNewTask({})
    }
    else{
      const date = new Date();
    setCount(count = count +1);
    let task = {
        id : count,
        name : newTask.name,
        time : `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
    }
    setTaskList([...taskList , task])
    setNewTask({})
    }
    
  }
  return (
   <section>
     <div className="add-task border shadow">
        <form onSubmit={submitHandler} >
            <input
             onChange={e=>setNewTask({...newTask, name:e.target.value})}
             type="text" name='task' placeholder='Add task' autoComplete='off'className='border' value={newTask.name  || '' } />
            <button type='submit'>{ newTask.id ? "Update" : "Add"}</button>
        </form>
    </div>
   </section>
  )
}
