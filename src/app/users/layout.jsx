import React from 'react'

const UsersLayout = ({children}) => {
  return (
    <div>
        <h2>Users Header</h2>
        {children}
        <h2>Users Footer</h2>
    </div>
  )
}

export default UsersLayout