
import React from 'react'
import {auth} from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import {getUserTestDrives} from '@/actions/test-drive';
export default async function ReserationsPage() {
    const {userId} = await auth();

    if(!userId)  {
        redirect('/sign-in?redirect=/reservations');
    }   

    const reservationsResult = await getUserTestDrives();

  return (
    <div className = 'container mx-auto px-4 py-12'>
        <h1 className  = 'text-6xl mb-6 gradient-title'>
            Your Reservations 
        </h1>

        <ReservationsList initialData = {reservationsResult} />
    </div>
  )
}
