import { useState } from "react"

 export default function Batsman() {

    const[score, setScore] = useState(0);

    const handleSingles = () => {
        const updateScore = score + 1;
        setScore(updateScore);
    }

    const handleFours = () => {
        const updateScore = score + 4;
        setScore(updateScore);
    }

    const handleSixes = () => {
        const updateScore = score + 6;
        setScore(updateScore);
    }

    return(
        <div>
            <h3>Player: Bangu batter </h3>
            <h2>Score: {score} </h2>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFours}>Four</button>
            <button onClick={handleSixes}>Six</button>
        </div>
    )
 }