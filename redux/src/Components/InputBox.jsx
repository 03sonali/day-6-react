import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { addList } from '../Features/Todo/Todo'

function InputBox() {
    const dispatch = useDispatch()
    const [value, setValue] = useState('')

    const addDataHandler = () => {
        dispatch(addList(value))
        setValue('')
    }

  return (
    <div>
        <input type="text" value={value} onChange={(el) => setValue(el.target.value)} />
        <button onClick={addDataHandler}>Add</button>
    </div>
  )
}

export default InputBox