import { useState, useImperativeHandle } from 'react'

const ToggleAble = (props) => {
  const [view, setView] = useState(false)

  const handleToggle = () => {
    setView(!view)
  }

  const showIfVisible = { display: view ? '' : 'none' }
  const hideIfVisible = { display: view ? 'none' : '' }

  useImperativeHandle(props.ref, () => {
    return { handleToggle }
  })

  return (
    <>
      <div style={hideIfVisible}>
        <button onClick={handleToggle}>{props.buttonLabel}</button>
      </div>
      <div style={showIfVisible} >
        {props.children}
        <button onClick={handleToggle}>cancel</button>
      </div>
    </>
  )
}

export default ToggleAble