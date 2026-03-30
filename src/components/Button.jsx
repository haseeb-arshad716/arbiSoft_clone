import React from 'react'

const Button = ({children, className = "", onClick}) => {
  return (
    <>
    <button type='submit' className={`primary-button ${className}`} onClick={onClick}  >
        {children}
    </button>
    </>
  )
}

export default Button
