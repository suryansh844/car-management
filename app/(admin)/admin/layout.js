import React from 'react'
import {getAdmin} from '@/actions/admin';
import {notFound} from 'next/navigation';
import Header from '@/components/header';
import Sidebar from './_components/Sidebar';
export default async function AdminLayout({children}) {

  const admin = await getAdmin(); // this format is not possible in client componenet
  if(!admin.authorized) {
    return notFound()
  }
  return (
    <div >
      <Header isAdminPage = {true} />
      <div className = 'flex h-full w-56 flex-col top-24 fixed inset-y-0 z-50'>
        <Sidebar />
      </div>

      <main className = 'md:pl-56 pt-[120px] h-full'>
        {children}
      </main>
    </div>
  )
}
