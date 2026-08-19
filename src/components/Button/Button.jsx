import getButtonStyling from "./getButtonStyling";

function Button({text, onClickHandler , styleType = "primary" , type = "button" }){
    console.log(text); // props is object jisko as argument pass kiye taki props me kuch bhi properites de ske
    return(
        <button
           onClick = {onClickHandler}
           type = {type}
           className={` px-4 py-2  ${getButtonStyling(styleType)} text-white `}
          
        
        >
            {text}
        </button>
    );

}

export default Button;