import { useState , useRef} from "react"
import ResultModal from "./ResultModal";

export default function TimerChallenge({title , targetTime}){

    const timer = useRef();
    const dialog = useRef();
    const [timeRemaining , setTimeRemaining] = useState(targetTime*1000)

    const timeActive = timeRemaining>0 && timeRemaining<targetTime*1000;

    if(timeRemaining<=0){
        dialog.current.showModal();
        clearInterval(timer.current)

        
    }

    function handleReset(event){
        setTimeRemaining(targetTime*1000);
        event.preventDefault();
        dialog.current.close()
    }

    function handleStart(){
        timer.current = setInterval(()=>{
            setTimeRemaining(previousTime => previousTime-10);
            
        } ,10);
    }

    function handleStop(){
        clearInterval(timer.current)
        dialog.current.showModal();
        
    }
    return (
        <>
            <ResultModal ref={dialog} timeLeft={timeRemaining}  targetTime={targetTime} onReset={handleReset}/>
            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime>1 ? 's' : ''}
                </p>
                <p >
                    <button onClick={timeActive ? handleStop : handleStart}>
                        {timeActive ? "Stop" : "Start"} Challenge
                    </button>
                </p>
                <p className={timeActive ? "active" : undefined}>
                    {timeActive ? "Time is running..." : "Timer inactive"} 
                </p>
            </section>
        </>
        
    )
}