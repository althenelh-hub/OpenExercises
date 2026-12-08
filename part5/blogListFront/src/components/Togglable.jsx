import { useState, useImperativeHandle } from 'react'

const Togglable = (props) => {
  const [visible, setVisible] = useState(false)
  const showButton = { display: visible ? 'none' : '' }
  const blogFormStyle = { display: visible ? '' : 'none' }



  const toggleVisibility = () => {
    setVisible(!visible)
  }

  useImperativeHandle(props.ref, () => {
    return { toggleVisibility }
  })

  return (
    <div>
      <div style={ showButton } >
        <button onClick={ toggleVisibility } >{ props.showButtonText }</button>
      </div>
      <div style={ blogFormStyle } >
        { props.children }
        <button onClick={ toggleVisibility }>cancel</button>
      </div>
    </div>
  )
}

export default Togglable