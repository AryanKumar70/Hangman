/** 
 * @param {The letters which is given as input and is to be expected to be guessed} => originalWord
 * @param {The letters which are guessed by used already} => guessedLetters
*/
export function getMaskedString(originalWord , guessedLetters){ 
    guessedLetters = guessedLetters.map(letter => letter.toUpperCase()); // ['h', 'M' , 'e']=> ['H' ,'M' ,'E' ]
    const guessedLettersSet = new Set(guessedLetters);

    const result = originalWord.toUpperCase().split('').map(char => {
        if(guessedLettersSet.has(char)){
            return char;
        }else{
            return "_";
        }

    });

    return result; // ["H _ _ B L _"]


}