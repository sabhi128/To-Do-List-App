'use client'
import React, { useState } from 'react'

const page = () => {
  const [task, setTask] = useState("");
  const [des, setDes] = useState("");
  const [mainTask, setMainTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setMainTask([...mainTask, {task, des}]);
    setTask('');
    setDes('');
    console.log(mainTask);
  }

  const delTsk =(i)=>{
    let copTsk = [...mainTask];
    copTsk.splice(i, 1);
    setMainTask(copTsk);
  }

  let renderTask = <h2>No task found</h2>
  if(mainTask.length>0){
    renderTask = mainTask.map((tsk, i)=>{
      return <li className='flex item-center justify-between mb-5' key={i}>
        <div className='flex items-center justify-between mb-5 w-2/3'>
        <h5 className='text-2xl font-bold'>{tsk.task}</h5>
        <h5 className='text-xl font-bold'>{tsk.des}</h5>
      </div>
      <button onClick={()=>{
        delTsk(i);
      }} className='bg-red-500 text-white text-2xl border-zinc-800 border-4 m-5 px-4 py-2 font-bold rounded'>Delete</button>
      </li>
    })
  }

  return (
    <div>
      <h1 className='bg-black text-white p-5 text-5xl font-bold text-center'>My To Do List</h1>
      <form  onSubmit={submitHandler}>
        <input type="text" placeholder='Enter Your task here' className='text-black text-2xl border-zinc-800 border-4 m-5 px-4 py-2' 
        value={task} onChange={(e) => setTask(e.target.value)} />
        <input type="text" placeholder='Enter description here' className='text-black text-2xl border-zinc-800 border-4 m-5 px-4 py-2' 
        value={des} onChange={(e) => setDes(e.target.value)} />
        <button className='bg-black text-white text-2xl border-zinc-800 border-4 m-5 px-4 py-2 font-bold rounded'>Add Task</button>
      </form>
      <hr/>
      <div className='p-8 bg-slate-200'>
        <ul>
          {renderTask}
        </ul>
      </div>
    </div>
  )
}

export default page
