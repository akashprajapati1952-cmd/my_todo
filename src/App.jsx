import React,{ useState } from 'react'
import Header from './Header'
import ShowPhrase from './ShowPhrase';
import AddPhrase from './AddPhrase';
import { dataContext } from './DataContext';


//hello

function App() {
  
  const [addingPhrase, setAddingPhrase] = useState(false);
  
  const [phrases, setPhrases] = useState([
    {name: 1, phrase: "Clean my computer", checkStatus: false},
    {name: 2, phrase: 'Buy a keyboard', checkStatus: false},
    {name: 3, phrase: 'Write an article about @xstate/test', checkStatus: true }
  ]);
  const toDoList=phrases.filter((phrase) => phrase.checkStatus === false);  
  const doneList=phrases.filter((phrase) => phrase.checkStatus === true);

  function handleAdd(){
    setAddingPhrase(true);
  }
  function handleRefresh(){
    setPhrases([...phrases,{name: phrases.length + 1, phrase: `Todo created by another user`, checkStatus: true}]);
  }

  return (
    
    <div className=" h-dvh w-dvw flex flex-col items-start">
      <dataContext.Provider value={{phrases, setPhrases}}>
        <Header />
        <div className='flex flex-col items-start grow p-5 gap-3'>
          <h1 className='text-xl font-bold' >Things to get done</h1>
          <button className='bg-yellow-400 px-2 border rounded-md' onClick={handleRefresh}>Refresh</button>
          <div>
        
            <h2>Things to do</h2>
            {toDoList.map((phrase) => (
              <ShowPhrase  name={phrase.name} key={phrase.name} >
                {phrase.phrase}
              </ShowPhrase>
            ))}
          
          </div>
          {addingPhrase ? <AddPhrase setAddingPhrase={setAddingPhrase}/>:<button className="bg-yellow-400 px-3 border rounded-2xl" onClick={handleAdd}>+ Add a todo</button>
          }
          <div>
            <h2>Things done</h2>
             {doneList.map((phrase) => (
              <ShowPhrase name={phrase.name} key={phrase.name} >
                {phrase.phrase}
              </ShowPhrase>
            ))}
           
          </div>
        </div>
      </dataContext.Provider >
    </div>
    
  )
}

export default App
