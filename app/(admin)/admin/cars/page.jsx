
import React from 'react'
import CarList from './_components/car-list'

export default function page() {
  return (
    <div className ='container mx-auto px-4 py-12 '>
        <h1 className = 'text-3xl font-bold '>Cars Management</h1>
        <CarList />
    </div>
  )
}
