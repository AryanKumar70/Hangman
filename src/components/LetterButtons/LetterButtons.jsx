const ALPHABETS = "QWERTYUIOPASDFGHJKLZXCVBNM"; 

function LetterButtons({text , guessedLetters , onLetterClick}){

    const orignalLetters = new Set(text.toUpperCase().split('')); // text ka letter convert to uppercase first here
    const guessedLettersSet = new Set(guessedLetters);

    const buttonStyle = function(letter){
        if(guessedLettersSet.has(letter)){
            return `${orignalLetters.has(letter) ? 'bg-green-500' : 'bg-red-500'}`;
        }else{
            return 'bg-blue-500';
        }
    } 

    function handleLetterClick(event){
        const characterOfTheLetter = event.target.value;
        onLetterClick?.(characterOfTheLetter);
    }

    const buttons = ALPHABETS.split('').map(letter => {
        return(
            <button
                key={`button-${letter}`}
                value={letter}
                onClick={handleLetterClick}
                disabled={guessedLettersSet.has(letter)}
                className={` h-12 w-12 m-1 text-white rounded-md ${buttonStyle(letter)}`}
            >
               {letter}
            </button>
        );
    });

    return(
        <>  
            {buttons}
        </>
    )

}
export default LetterButtons;