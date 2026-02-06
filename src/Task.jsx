import { useState } from "react";

export default function Task() {
  const [task, settask] = useState("");
  const [status, setstatus] = useState("");
  const [submittedData, setSubmittedData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  function handlesubmit(e) {
    e.preventDefault();

    if (editIndex === null) {
      setSubmittedData([...submittedData, { task, status }]);
    } else {
      
      const newData = [...submittedData];
      newData[editIndex] = { task, status };
      setSubmittedData(newData);
      setEditIndex(null);
    }

    settask("");
    setstatus("");
  }

  function handleDelete(index) {
    const newData = submittedData.filter((_, i) => i !== index);
    setSubmittedData(newData);
  }

  function handleUpdate(index) {
    settask(submittedData[index].task);
    setstatus(submittedData[index].status);
    setEditIndex(index);
  }
  let buttonText;

   if (editIndex === null) {
       buttonText = "ADD";
        } 
        else 
    {
        buttonText = "UPDATE";
    }

  return (
    <>
      <form onSubmit={handlesubmit}>
        <h1 style={{ fontFamily: "areil", color: "black" }}>TO DO LIST</h1>

        <input name="task"placeholder="Enter task to be done?"style={{width: "100%",height: "40px", marginBottom: "10px", borderRadius: "5px", border: "solid black",}}value={task}
          onChange={(e) => settask(e.target.value)}/><br />

        <input name="status" placeholder="Status of task..." style={{ width: "100%",height: "40px",borderRadius: "5px",border: "solid black",}}value={status}
        onChange={(e) => setstatus(e.target.value)}/><br />

        <button type="submit" style={{ marginBlock: "10px", border: "solid black" }}>{buttonText}</button>
      </form>

     {submittedData.length > 0 && (
  <table border="4" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
    <thead>
      <tr>
        <th>s.no</th>
        <th>Task</th>
        <th>Status</th>
        <th>Update</th>
        <th>Delete</th>
      </tr>
    </thead>

    <tbody>
      {submittedData.map((item, index) => (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.task}</td>
          <td>{item.status}</td>
          <td>
            <button onClick={() => handleUpdate(index)} style={{ marginBlock: "10px", border: "solid black" }}>UPDATE</button>
          </td>
          <td>
            <button onClick={() => handleDelete(index)} style={{ marginBlock: "10px", border: "solid black" }}>DELETE</button>
          </td>
        </tr>
      ))}
        </tbody>
    </table>
    )}
    </>
  );
}
