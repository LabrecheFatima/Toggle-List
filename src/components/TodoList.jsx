import { useState } from "react";

// 📋 REACT TODO LIST APPLICATION

function TodoList() {

    // istask[0] = false means first task is not completed
    // istask[1] = true would mean second task is completed

    const [istask, setIsTask]= useState([false, false]);
    const [tasks, setTasks]= useState(['Study Math', 'eat healthy']);

    function addTask() {
        const newTask= document.getElementById('taskInput').value;

        // clear the input field after getting the value
        document.getElementById('taskInput').value= '';

        // creates new array with existing tasks + new task
        setTasks([...tasks, newTask]);
        setIsTask([...istask, false]);

    }
    function toggleTask(index) {
        // create a copy of the current istask array
        const newIstask= [...istask];
        // flip the boolean value
        newIstask[index]= !newIstask[index];
        setIsTask(newIstask);

    }
    return (
        <div className= 'container'>
            <h1 className="title-list">My Todo List</h1>
            <div className="task-container">
                <ul className="task">
                    {/*(task, index) gives us both the task content and its position*/}
                    {tasks.map((task, index) =>
                        <li key= {index}> 
                            <input 
                                type= 'checkbox'
                                className="checkbox"
                                checked= {istask[index]}
                                onChange={() => toggleTask(index)}/>
                            <span>{task}</span>
                            {/*Ternary operator: condition ? trueValue : falseValue*/}
                            <span className= {`status-text ${istask[index] ? 'completed': 'not-completed'}`}>{istask[index] ? 'completed': 'not completed'}</span>
                            </li>)}
                </ul>
                <input type= 'text' id= 'taskInput' placeholder="enter task..."/>
                <button onClick={addTask}>Add list</button>
            </div>
        </div>
    )
}

export default TodoList;