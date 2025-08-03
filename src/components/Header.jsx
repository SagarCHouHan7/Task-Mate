import React from 'react'
import Logo from '../assets/task-mate-logo.jpg'
export const Header = ({setTheme}) => {
  return (
    <div className='header border shadow'>
        <div className="name">
            <img src={Logo} alt="Task-mate-Logo" className='logo'/>
            <span>TaskMate</span>
        </div>
        <div className="theme-selector">
            <p onClick={()=>setTheme('light')} className='light border'></p>
            <p onClick={()=>setTheme('dull')} className='dull border'></p>
            <p onClick={()=>setTheme('dark')} className='dark border'></p>
            <p onClick={()=>setTheme('g1')} className='g1 border'></p>
            <p onClick={()=>setTheme('g2')} className='g2 border'></p>
            <p onClick={()=>setTheme('g3')} className='g3 border'></p>
        </div>
    </div>
  )
}
