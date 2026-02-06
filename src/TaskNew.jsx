// import { useState } from "react";

// export default function TaskNew(){
//     let type="";
//     let [result,setresult]=useState("");
//     let [age,setAge]=useState("");
//     function submit(e){
//          e.preventDefault();
//         if( age<20)
//         {
//             console.log("GENZZ");
//             type="GENZZ";
//         }else if(age>20 && age<=30)
//         {
//             console.log("MILLENNIALS");
//             type="MILLENNIALS";
//         }else if(age>30 && age<=40)
//         {
//             console.log("older");
//             type="older";
//         }else{
//             console.log("not in range");
//             type="not in range";
//         }
//         setresult(type);
//     }
//     return(
//         <>
//         <form onSubmit={submit}>
//         <input className="age" placeholder="please enter price"  value={age} onChange={(e)=>setAge(e.target.value)} style={{width: "100%",height: "40px", marginBottom: "10px", borderRadius: "5px", border: "solid black",}}></input><br/>
//         <button style={{border:"solid black"}}>submit</button>
//         </form>
//         <h1>{result}</h1>
//         </>
//     );
// }