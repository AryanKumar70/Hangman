import { Link } from "react-router-dom";
import Maskedtext from "../components/MaskedText/MaskedText";
import LetterButtons from "../components/LetterButtons/LetterButtons";
import HangMan from "../components/Hangman/Hangman";
import { useContext, useState } from "react";
import { Wordcontext } from "../context/wordContext";
function PlayGame(){

    //const [searchParams] = usesearchParams(); // searchparams[ek page se next page me word ko bhejna ke method]
    //console.log(searchParams.get("text"));

     //const{text,id} = useParams(); // pathparams

    // const {state} = useLocation(); // React Router state to transfer data from one page to another 
     const {wordList ,word} = useContext(Wordcontext);

     const [guessedLetters , setGuessedLetters] = useState([]);
     const [step , setStep] = useState(0);


     function handleLetterClick(letter){
        if(state?.wordSelected?.toUpperCase().includes(letter)){
            console.log('Correct');
        }else{
            console.log('Wrong');
            setStep(step + 1);
        }
        setGuessedLetters([...guessedLetters , letter]);
     }

    return(
        <>
           <h1>Play Game  </h1>
           {wordList.map(wordObject => <li key={wordObject.id}>{wordObject.wordValue}</li>)}

           {word &&(
            <>
                <Maskedtext  text ={word} guessedLetters={guessedLetters} />
                <div>

                    <LetterButtons text ={word} guessedLetters={guessedLetters} onLetterClick={handleLetterClick} />

                </div>
                <div>
                    <HangMan step={step} />
                </div> 
            </>

           )}
            <Link to='/'>Home</Link>
            <Link to='/start' className="text-blue-400">Start Game Link</Link> 
        </>
    );

}
export default PlayGame;