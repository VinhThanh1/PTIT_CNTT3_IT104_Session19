import {useRef, useState} from 'react'

export default function RenderCounter() {   
    const [value, setValue] = useState("");    
    const renderCount = useRef(0);
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        renderCount.current += 1;
        setValue(e.target.value)
    }
  return (
    <div>
       <h2> Component Render Counter</h2>
        <label htmlFor=""> Input: </label>
        <input value={value} onChange={handleChange}/>
        <p>{renderCount.current}</p>
    </div>
  )
}
