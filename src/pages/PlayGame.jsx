import { Link, useLocation } from "react-router-dom";
import Maskedtext from "../components/MaskedText/MaskedText";
function PlayGame(){

    //const [searchParams] = usesearchParams(); // searchparams[ek page se next page me word ko bhejna ke method]
    //console.log(searchParams.get("text"));

     //const{text,id} = useParams(); // pathparams

     const {state} = useLocation(); // React Router state to transfer data from one page to another 

    return(
        <>
           <h1>Play Game {state.wordSelected} </h1>
           <Maskedtext  text ={state.wordSelected} guessedLetters={[]} />
            <Link to='/start' className="text-blue-400">Start Game Link</Link> 
        </>
    );

}
export default PlayGame;