import React from 'react'
import TestDriveList from './_components/test-drive-list'

export const metaData = {
    title : 'Test Drives | Vehiql',
    description : 'Manage test drive bookings'
}
export default function TestDrivePage() {
  return (
      
    <div className = 'p-6'>
        <h2 className= 'text-2xl font-bold mb-6'>
            Test Drive Management 
        </h2>
        <TestDriveList />
    </div>
  )
}
