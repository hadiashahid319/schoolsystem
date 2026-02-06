import { useState } from "react";

export default function Adding()
{   
    const[task,settask]=useState("");
    const[status,setstatus]=useState("");
    const[data,setdata]=useState([]);
    let [index,setindex]=useState("");
    function handlesubmit(e){
        e.preventDefault();
        if(index==null)
        {
           setdata( [...data,{task,status}]);
        }
        else{
        setdata(data.map((item, i) => 
        i === index ? { task, status } : item));
        setindex(null);
        setstatus("");
        settask("");
        }
    }
    function handleDelete(index) {
    setdata(data.filter(function(item, idx) {
    return idx !== index;
    }));
    }
    function handleupdate(index) {
    settask(data[index].task);     
    setstatus(data[index].status);  
    setindex(index);             
    } 
   let button;
   if(index===null)
   {
    button="add";
   }
   else{
    button="update";
   }
    return(
    <div>
      <form onSubmit={handlesubmit}>
        <h1 style={{ fontFamily: "areil", color: "black" }}>TO DO LIST</h1>

        <input name="task"placeholder="Enter task to be done?"style={{width: "100%",height: "40px", marginBottom: "10px", borderRadius: "5px", border: "solid black",}}value={task}
          onChange={(e) => settask(e.target.value)}/><br />

        <input name="status" placeholder="Status of task..." style={{ width: "100%",height: "40px",borderRadius: "5px",border: "solid black",}}value={status}
        onChange={(e) => setstatus(e.target.value)}/><br />

        <button type="submit" style={{ marginBlock: "10px", border: "solid black" }}>{button}</button>
      </form>
    <table border="4" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
    <thead>
    <th>index</th>
    <th>task to be done?</th>
    <th>status</th>
    <th>delete</th>
    <th>update</th>
    </thead>
    </table>
    
    {data.map((value, index) => (
    <table border="4" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
    <div key={index}>
   <tbody> 
    <td>{index + 1}</td>
    <td>{value.task}</td>
    <td>{value.status}</td>
    <td><button style={{ marginBlock: "10px", border: "solid black" }} onClick={() => handleDelete(index)}>delete</button></td>
    <td><button style={{ marginBlock: "10px", border: "solid black" }} onClick={() => handleupdate(index)}>update</button></td>
    </tbody>
    </div>
    </table>
))}
</div> 
);
}
