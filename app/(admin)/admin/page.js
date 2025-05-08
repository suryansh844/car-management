import { getDashboardData } from '@/actions/admin'
import React from 'react'
import Dashboard from './_components/dashboard';

export const metaData = {
  title : 'Dashboard Data | Vehiql',
  description : 'Admin dashboard for vehiql car marketplace'
}
export default async  function page() {
  const dashboardData = await getDashboardData();

  return (
    <div className = 'p-6 '>
      <h1 className='text-2xl font-bold mb-6'>
        Dashboard
      </h1>
      <Dashboard initialData={dashboardData}/>
    </div>
  )
}
