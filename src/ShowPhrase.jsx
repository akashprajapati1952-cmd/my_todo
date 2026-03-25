import React, { useEffect } from "react";
import { dataContext } from "./DataContext";

export default function ShowPhrase({name,children}) {
  const {phrases, setPhrases} = React.useContext(dataContext);
 
  const phrase = phrases.find((p) => p.name === name);
      
  function handleChange(e){
    const updatedPhrases = phrases.map((phrase) => {
      if(phrase.name === name){
       
        return ({...phrase, checkStatus: e.target.checked});
      }
      else{
        return phrase;
     }
    });
    setPhrases(updatedPhrases);
  }
  
  
  return(
    <div className={`flex items-center gap-2  `}>
      <input type='checkbox' name={name} checked={phrase?.checkStatus || false}  onChange={handleChange} />
      <p>{children}</p>
    </div>
    );
};