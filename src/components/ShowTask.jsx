

export const ShowTask = ({taskList , setTaskList , count , setCount , newTask , setNewTask}) => {
    
    const deleteHandler = (id)=>{
        setCount(0)
        let idCounter = 0;
        let newList = taskList.filter(task => task.id !== id).map((task)=>({
            id: ++idCounter,
            name : task.name,
            time : task.time
        }))
        setTaskList(newList)
        setCount(idCounter)
    }

    const editHandler = (id)=>{
        let updatingTask = taskList.find(task => task.id === id)
        setNewTask(updatingTask)

    }
   
    
  
  return (  
    <div className="show-task border">
        <div className="head">
            <div>
                <span className="todo">todo</span>
                <span className='count'>{count}</span>
            </div>
            <button onClick={
                ()=>{
                    setCount(0)
                    setTaskList([])
                }
                }>Clear All</button>
        </div>
        <hr />
        <div className="task-list-container ">
            <ul className='task-list'>
                {taskList && taskList.map((task)=>(
                    <li className='task shadow' key = {task.id}>
                        <div className="content">
                            <h5><span className='ids'>{task.id}.</span> {task.name}</h5>
                            <p>{task.time}</p>
                        </div>
                        <div className="options">
                            <i onClick={()=>editHandler(task.id)} className="bi bi-pencil edit"></i>
                            <i onClick={()=>deleteHandler(task.id) } className="bi bi-trash3 delete"></i>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  )
}
