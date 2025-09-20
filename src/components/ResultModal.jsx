import { createPortal } from "react-dom"

export default function ResultModal({ targetTime , ref , timeLeft , onReset}){

    const userLost = timeLeft <=0
    const score = Math.round((1-(timeLeft/(targetTime*1000)))*100)
    return (createPortal(
        <dialog ref={ref} className="result-modal" onClose={onReset}>
            {userLost && <h2>You Lost</h2>}
            {!userLost && <h2>Your score {score}</h2>}
            <p>The target time was <stong>{targetTime} seconds.</stong></p>
            <p>You stopped the timer with <strong>{(timeLeft/1000).toFixed(2)} seconds left!</strong></p>
            <form action="dialog" onSubmit={onReset}>
                <button>Close</button>
            </form>
        </dialog>,
        document.getElementById("modal")

    )
)}