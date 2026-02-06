export default function Bingo(){
    let playerX=true;
    let winningpattern=[[1,2,3,4,5],[6,7,8,9,10],[11,12,13,14,15],[16,17,18,19,20]];
    function winpattern() {
    for (let i = 0; i < winningpattern.length; i++){
    let a = winningpattern[i][1];
    let b = winningpattern[i][2];
    let c = winningpattern[i][3];
    let d = winningpattern[i][4];
    let e = winningpattern[i][5];
      if (button[a] !== "" && button[a] === button[b] && button[b] === button[c] && button[c] === button[d] && button[d] === button[e]) {
        console.log("winner =",button[a]);
      }
    }
  }
  function handlebutton(e){
    e.preventDefault; 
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
    winpattern();

  }

    return(
        <>
        <h1>BINGO STOP</h1>
        <button>B</button ><button name="1" onClick={handlebutton}>1</button><button name="2" onClick={handlebutton}>2</button><button name="3" onClick={handlebutton}>3</button><button name="4" onClick={handlebutton}>4</button><button name="5" onClick={handlebutton}>5</button><br/>
        <button>I</button><button name="6" onClick={handlebutton}>6</button><button name="7" onClick={handlebutton}>10</button><button name="8" onClick={handlebutton}>14</button><button name="9" onClick={handlebutton}>18</button><button name="10" onClick={handlebutton}>22</button><br/>
        <button>N</button><button name="11" onClick={handlebutton}>7</button><button name="12" onClick={handlebutton}>11</button><button name="13" onClick={handlebutton}>15</button><button name="14" onClick={handlebutton}>19</button><button name="15" onClick={handlebutton}>23</button><br/>
        <button>G</button><button name="16" onClick={handlebutton}>8</button><button name="17" onClick={handlebutton}>12</button><button name="18" onClick={handlebutton}>16</button><button name="19" onClick={handlebutton}>20</button><button name="20" onClick={handlebutton}>24</button><br/>
        <button>O</button><button name="21" onClick={handlebutton}>9</button><button name="22" onClick={handlebutton}>13</button><button name="23" onClick={handlebutton}>17</button><button name="24" onClick={handlebutton}>21</button><button name="25" onClick={handlebutton}>25</button><br/>
        </>
    );
}