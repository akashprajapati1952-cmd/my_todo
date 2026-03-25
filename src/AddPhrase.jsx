import React from 'react'
import { dataContext } from './DataContext';

export default function AddPhrase({setAddingPhrase}) {
  const [value, setValue] = React.useState('');
  const {phrases, setPhrases} = React.useContext(dataContext);

  function handleCancel(){
    setAddingPhrase(false);
  }

  function handleSave(){
    setPhrases([...phrases, {name: phrases.length + 1, phrase: value, checkStatus: false}]);
    setValue('');
    setAddingPhrase(false);
  }
  return (
    <div>
      <h2>Create a todo</h2>
      <input type='text' placeholder='Write an article about Xstate' className='border rounded-md px-2 py-1 border-gray-500' value={value} onChange={(e) => setValue(e.target.value)} />
      <div className='flex items-center gap-2 mt-2'>
        <button className='bg-yellow-400 px-3 border rounded-2xl' onClick={handleSave}>Save</button>
        <button className='px-2 border rounded-md' onClick={handleCancel}>Cancel</button>
      </div>
    </div>
  )
}