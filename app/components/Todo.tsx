"use client"
import {useEffect, useState} from 'react'

const Todo = () => {

    const [task, setTask] = useState('')
    const [tasks, setTasks] = useState<{_id?: string, text: string, completed: boolean}[]>([])


    const fetchtodos = async () =>{
      const res = await fetch("/api/todos")
      const data = await res.json()
      setTasks(data)
    }

    useEffect(() => {
      fetchtodos()  
    }
    , [])
    

    const handleAddTask = async () => {

      if(!task.trim()) return

      await fetch("/api/todos",{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({text: task})
      })
      setTask('')
      fetchtodos()
        
    }

    const handleDeleteTask = async (id: string) => {
      await fetch("/api/todos",{
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({id})})
      
      fetchtodos()
    }


    const handleToggleComplete = (id: string) => {
      fetch("/api/todos",{
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({id})})
      fetchtodos()
    }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
      <div className="mb-4">
        <input  type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a new task"
        />
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={handleAddTask}
        >
          Add Task
        </button>
      </div>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} className="flex justify-between items-center mb-2">
            <span className={t.completed ? "line-through text-gray-500" : "text-gray-800"}>
              {t.text}
            </span>
            <div className='flex gap-4'>
              <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                      onClick={() => handleToggleComplete(t._id?.toString() || '')}
              >
                {t.completed ? "Undo" : "Complete"}
              </button>
              <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                      onClick={() => handleDeleteTask(t._id?.toString() || '')}
              >               Delete
              </button>
            </div>
            
          </li>
        ))}
      </ul>

    </div>
  )
}

export default Todo