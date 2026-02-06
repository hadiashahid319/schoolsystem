export default function Calculator(){
     let result;
    let display="";
    let firstvalue=null;
    let operator="";
    function add(a,b){
        return a+b;
 
    }
    function sub(a,b){
        return a-b;
        
    }
    function div(a,b){
        if(b!==0)
        return a/b;
        
    }
    function mult(a,b){
        return a*b;
        
    }
    function handleButton(value){
        if(value=="0"||value=="1"|| value=="2"|| value=="3"|| value=="4"|| value=="5"|| value=="6"|| value=="7"||value=="8"||value=="9")
        {
            display=display+value;
            document.getElementsByClassName("screen")[0].value = display;
        }
        if(value==="+"||value==="-"|| value==="*"|| value==="^"|| value==="%")
        {
            firstvalue=Number(display);
            operator=value;
            display="";
            return;
        }
        if(value ==="=")
        {
            let secondvalue=Number(display);
            switch(operator){
                case "+": 
                result = add(firstvalue, secondvalue); 
                break;
                case "-": 
                result = sub(firstvalue, secondvalue); 
                break;
                case "*": 
                result = mult(firstvalue, secondvalue); 
                break;
                case "/": 
                result = div(firstvalue, secondvalue); 
                break;
                default: 
                result = secondvalue;
            }
            display = result;
            document.getElementsByClassName("screen")[0].value = display;
        }

    }
    return(
        <>
        <input className="screen"readOnly style={{width: "100%",height: "40px", marginBottom: "10px", borderRadius: "5px", border: "solid black",}}></input><br/>
        <button name="1" onClick={() => handleButton("1")} >1</button><button name="2" onClick={() => handleButton("2")}>2</button><button name="3" onClick={() => handleButton("3")}>3</button><br/>
        <button name="4" onClick={() => handleButton("4")}>4</button><button name="5" onClick={() => handleButton("5")}>5</button><button name="6" onClick={() => handleButton("6")}>6</button><br/>
        <button name="7" onClick={() => handleButton("7")}>7</button><button name="8" onClick={() => handleButton("8")}>8</button><button name="9" onClick={() => handleButton("9")}>9</button><br/>
        <button name="+" onClick={() => handleButton("+")}>+</button><button onClick={() => handleButton("-")}>-</button><button onClick={() => handleButton("*")}>*</button><br/>
        <button onClick={() => handleButton("%")}>%</button><button name="0" onClick={() => handleButton("0")}> 0</button><button onClick={() => handleButton("^")}>^</button><br/>
        <button onClick={() => handleButton("=")}>=</button>
        </>
    );

}