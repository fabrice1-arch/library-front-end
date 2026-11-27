import React from 'react'
import { Link } from 'react-router'

function LibraryHeader() {
  return (
    <div>
      <nav>
        <Link to="/main" style={{ paddingRight: "10px" }}>DASHBOARD</Link>
        <Link to="/" style={{ paddingRight: "10px" }}>login</Link>
        <Link to="/office" style={{ paddingRight: "10px" }}>OFFICE</Link>
      </nav>
    </div>
  )
}

export default LibraryHeader
