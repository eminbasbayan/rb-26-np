"use client"

import { useParams } from 'next/navigation'
import React from 'react'

const UserDetailsPage = () => {
  const params = useParams()

  console.log(params);
  
  return (
    <div>
        <h1>UserDetailsPage</h1>
        <h2>Kullanıcı username:</h2>
        {params.username}
    </div>
  )
}

export default UserDetailsPage