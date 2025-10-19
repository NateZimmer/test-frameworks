import { useState } from 'react'

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function Nav({nav_items=[]}) {
  return (
      <div style={{textAlign:'center'}}>
          {nav_items.map((nav,index)=><Link className='nav' to={nav} key={index}>{nav}</Link>)}
      </div>
  )
}

export default Nav
