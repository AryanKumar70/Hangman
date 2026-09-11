import { Link } from "react-router-dom"
import Button from "../components/Button/Button"
import { useContext, useEffect } from "react"
import { Wordcontext } from "../context/WordContext";


function Home(){
    

    const [setWordList ,setWord] = useContext(WordContext); // coming from the users

    
    async function fetchWords(){
        const response = await fetch('http://localhost:3000/words');
        const data = await response.json(); // data taken from storage is first convert into json file 
        console.log(data);

        setWordList([...data])

        const randomIndex = Math.floor(Math.random() * data.length);
        console.log(data[randomIndex]);

        setWord(data[randomIndex].wordValue);

    }

    useEffect(() => {
        fetchWords();

    }, []);
    
    return(
        <>
            <Link to='/play' >
                <Button text="Single Player "/>
            </Link>
            <br />
            <Link to="/start">
                <div className="mt-4">
                    <Button text="Multi Player"  styleType="secondary"/>

                </div>
                
            </Link>
        
        </>
    )
}
export default Home