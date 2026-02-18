import {useState} from "react";

function Square({value,onSquareClick}){
   return (
    <button className="square" onClick={onSquareClick}>
      {value && (
        <span className={value === "X" ? "x" : "o"}>
          {value}
        </span>
      )}
    </button>
  );
}

function calculateWinner(currentSquares){
  const lines =[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8]
  ];
  for(let i=0;i<lines.length;i++){
    const [a,b,c]=lines[i];
    if(currentSquares[a]&&currentSquares[a]==currentSquares[b]&&currentSquares[a]==currentSquares[c]){
      return currentSquares[a];
    }
  }
  return null;
}
function Board({xIsnext,squares,onPlay}){
  // const [xstate,setXstate] = useState(true);
  // const [squares,setSquares] = useState(Array(9).fill(null));
  // const [history,setHistory]=useState(squares)
  function handleClick(i){
    if(squares[i]||calculateWinner(squares)){
      return;
    }

    const nextSquares = squares.slice()
    if(xIsnext)
      nextSquares[i]='X';
    else 
      nextSquares[i]='O';
    // setSquares(nextSquares);
    // setXstate(!xstate);
    // setHistory(nextSquares)
    onPlay(nextSquares);
  }
  const winner = calculateWinner(squares);
  let status;
  if(winner){
    status = "Winner!!:"+winner;
  }else{
    status = "Next Player:"+(xIsnext?'X':'O')
  }

  return<>
    <div className="status">{status}</div>
    <div className="board-row">
      <Square value={squares[0]} onSquareClick={()=>handleClick(0)} />
      <Square value={squares[1]} onSquareClick={()=>handleClick(1)}/>
      <Square value={squares[2]} onSquareClick={()=>handleClick(2)}/>
    </div>
    <div className="board-row">
      <Square value={squares[3]} onSquareClick={()=>handleClick(3)}/>
      <Square value={squares[4]} onSquareClick={()=>handleClick(4)}/>
      <Square value={squares[5]} onSquareClick={()=>handleClick(5)}/>
    </div>
    <div className="board-row">
      <Square value={squares[6]} onSquareClick={()=>handleClick(6)}/>
      <Square value={squares[7]} onSquareClick={()=>handleClick(7)}/>
      <Square value={squares[8]} onSquareClick={()=>handleClick(8)}/>
    </div>
  </>;
}

export default function Game(){
  // const [xIsnext,setXIsnext]=useState(true);
  const [history,setHistory]=useState([Array(9).fill(null)]);
  const [currentMove,setCurrentMove]=useState(0)
  const currentSquares = history[currentMove];
  const xIsnext = (currentMove%2===0);

  function handlePlay(nextSquares){
    const nextHistory=[...history.slice(0,currentMove+1),nextSquares]
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length-1);
    // setXIsnext(!xIsnext);
  }

  function jumpto(nextmove){
    // const nextHistory = [...history.slice(0,currentMove+1),nextSquares]
    setCurrentMove(nextmove);
    // setXIsnext(nextmove%2===0);

  }

  const moves=history.map((squares,move)=>{
    let description;
    if(move>0){
      description="Go to move#"+move;
    }
    else
      description="Go to game Start"+move;
    return(
      <li key={move} onClick={()=>jumpto(move)} >{description}</li>
    )
  });
  return (
  <div className="game-container">

    <div className="left-panel">
      <Board
        xIsnext={xIsnext}
        squares={currentSquares}
        onPlay={handlePlay}
      />
    </div>

    <div className="right-panel">
      <div className="status-box">
        <h2>
          {calculateWinner(currentSquares)
            ? "🎉 Winner: " + calculateWinner(currentSquares)
            : "Next Player: " + (xIsnext ? "X" : "O")}
        </h2>
      </div>

      <div className="history-box">
        <h3>Moves</h3>
        <ol className="moves-list">{moves}</ol>
      </div>
    </div>

  </div>
);

}