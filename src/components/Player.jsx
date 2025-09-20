import { useState ,useRef } from "react";

export default function Player() {
  // const [playerNameInput, setPlayerNameInput] = useState("");
  const [playerName, setPlayerName] = useState(null);
  const playerNameInput = useRef(null)

  // function handleChange(event) {
  //   setPlayerNameInput(event.target.value);
  // }

  function handleClick() {
    if(playerNameInput.current.value.trim()!==""){
      setPlayerName(playerNameInput.current.value); 
    }
    playerNameInput.current.value = ""
  }

  return (
    <section id="player">
      <h2>Welcome {playerName ?? "unknown entity"}</h2>
      <p>
        <input 
        ref={playerNameInput}
          type="text" 
          // onChange={handleChange} 
          // value={playerNameInput}
        />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
