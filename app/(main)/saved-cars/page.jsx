
import { getSavedCars } from '@/actions/car-listing';
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/dist/server/api-utils';
import React from 'react'
import SavedCarsList from './_components/saved-car-list';
export default async function SavedCarPage() {
    const {userId} = await auth();

    if(!userId) {
        redirect('/sign-in?redirect=/saved-cars');
    }

    const savedCarResult = await getSavedCars();

  return (
    <div className = 'container mx-auto px-4 py-12 '>
        <h1 className='text-6xl mb-6 gradient-title'>Your saved cars</h1>
        <SavedCarsList initialData={savedCarResult}/>
    </div>
  )
}
