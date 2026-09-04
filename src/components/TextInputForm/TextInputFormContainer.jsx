import {useEffect, useState } from "react";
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
     
    useEffect(() => {
        console.log("Component first loaded");// not call on update
    } , []); //passing empty dependency array

    useEffect(() => {
        console.log("Component first load and update");
    }); // not passing depdency array

    useEffect(() => {
        console.log("Component first loaded and update value changed");// not call on update
    } , [value]); // passing dependency array with some value

    useEffect(() => {
        console.log("Component first load and inputype value changed");// not call on update
    } , [inputType]);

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


