export default function Game() {
  let playerX = true;
  let winner="";
  let button = ["", "", "", "", "", "", "", "", ""];
  const winningpattern = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    function winpattern() {
    for (let i = 0; i < winningpattern.length; i++){
    let a = winningpattern[i][0];
    let b = winningpattern[i][1];
    let c = winningpattern[i][2];
      if (button[a] !== "" && button[a] === button[b] && button[b] === button[c]) {
        winner = button[a];   
        console.log("winner",button[a]);
       disableAllButtons();
      return;

    
      }
    }
  }
  function handlebutton(e) {
    e.preventDefault();
    const index = e.target.name;
    if (playerX === true) {
        
      e.target.innerText = "X";
      button[index] = "X";
      playerX = false;
    } else {
      e.target.innerText = "O";
      button[index] = "O";
      playerX = true;
    }
     e.target.disabled = true;
     winpattern()
  }
  function disableAllButtons() {
  let buttons = document.getElementsByTagName("button");
  for (let i = 0; i < winningpattern.length; i++) {
    buttons[i].disabled = true;
  }
}

  return (
    <form>
        <h1>TIC TAC TO</h1>
      <button name="0" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><button name="1" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><button name="2" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><br/>
      <button name="3" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }} ></button><button name="4" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><button name="5" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><br/>
      <button name="6" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><button name="7" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><button name="8" onClick={handlebutton} style={{ marginBlock: "10px", border: "solid black" }}></button><br/>
      <button style={{ marginBlock: "10px", border: "solid black" }}>RESET</button>
    </form>
  );
}
