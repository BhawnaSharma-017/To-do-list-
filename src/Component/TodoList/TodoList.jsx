import './TodoList.css'
import { useEffect, useState } from "react"

const TodoList = () => {

    const [todos ,setTodos] = useState(() =>{
        const saved = localStorage.getItem("todos");
        return saved ? JSON.parse(saved) : [];
    });
    const [text , setText] = useState("");

    const addTodos = () =>{
        if(!text.trim()) return;
        setTodos([...todos , {id:Date.now() , text , completed:false}])
        setText("");
    }

    const deleteTodo = (id) =>{
        setTodos(todos.filter((todo) => todo.id !== id ))
        /* setTimeout(()=> alert("Task deleted"),1000); */
    }

    const toggleButton = (id) =>{
        setTodos(
            todos.map((todo) => todo.id === id 
        ? {...todo,completed:!todo.completed} : todo)
        )
    }

    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos))
    },[todos]);
    
  return (
    <div className='todo-list'>
        <h1>Todos List</h1>
      <input type="text" placeholder='Enter your task' value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={addTodos}>Add Task</button>
      <div className="div-content">
        {todos.map((todo)=>(
            <div className='todo-content'>
                <input type="checkbox" onChange={()=> toggleButton(todo.id)} />
                <p>{todo.text}</p>
                <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
                 <p>{todo.completed ? "Complete" : ""}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default TodoList



