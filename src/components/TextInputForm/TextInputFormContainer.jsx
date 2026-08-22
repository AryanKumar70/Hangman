import { useState } from "react";
import TextInputForm from "./TextInputForm";
import { Navigate, useNavigate } from "react-router-dom";
  
function TextInputFormContainer(){ 

    const [inputType , setInputType] = useState("password");
    const [value , setValue] = useState("");  // here user interaction ko state variable me store kiye

    const navigate= useNavigate();

    // here logic ko in separate js file me kiye and link with ui file
    function handleFormSubmit(event){
        event.preventDefault();
        console.log("Form Submitted", value);
        if(value){
            //if we have something in value then we want to go in play page
            navigate(`/play`, {state: {wordSelected:value }}); // navigate kro in play page 5sec ke baad 
              
        }

    }

    function handleTextInputChange(event){
        console.log("Text input Changed");
        console.log("event.target.value");
        setValue(event.target.value);
    }

    function handleShowHideClick(){
        console.log("Show/Hide button clicked");
        if(inputType== "password"){
            setInputType("text");
        } else{
            setInputType("password");
        }
        console.log(inputType); 
        
    }

    return(
        <TextInputForm
           inputType={inputType}
           handleFormSubmit={handleFormSubmit}
           handleTextInputChange={handleTextInputChange}
           handleShowHideClick={handleShowHideClick}
        
        />

    );

}

export default TextInputFormContainer;


