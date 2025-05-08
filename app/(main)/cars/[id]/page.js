import { getCarById } from '@/actions/car-listing';
import NotFound from '@/app/not-found';
import React from 'react'
import CarDetails from './_components/car-details';

export async function generateMetaData({params}) {
  const {id} = await params;
  const result = await getCarById(id);

  if(!result.success) {
    return {
      title : 'Car not found | Vehiql',
      description : 'the requested car could not be found'
    }
  }
  const car = result.data;
  return {
    title : `${car.title} ${car.make} ${car.model} | Vehiql`,
    description : car.description.substring(0,100),
    openGraph : {
      images : car.images?.[0] ? [car.images[0]]: []
    }
  }
}
export default async function CarPage({params}) {
    const {id}= await params;
    const result = await getCarById(id);
    
    if(!result.success) {
      return NotFound();
    }

  return (
    <div className = 'container mx-auto px-4 py-12'>
        <CarDetails car= {result.data} testDriveInfo = {result.data.testDriveInfo} />
    </div>
  )
}
