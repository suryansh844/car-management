'use server';
import {auth } from '@clerk/nextjs/server';
import {db} from '@/lib/prisma';
import {revalidatePath} from 'next/cache';

export async function getDealerShipInfo(){
    try {
        const {userId} = await auth();

        if(!userId) throw new Error("Unauthorized");
        const user = await db.user.findUnique({
            where : {clerkUserId : userId}
        })

        if(!user) {
            throw new Error("User not found");
        }

        let dealerShip = await db.dealerShipInfo.findFirst({
            include : {
                workingHours : {
                    orderBy : {
                        dayOfWeek : "asc"
                    }
                }
            }
        })

        if(!dealerShip) {
            dealerShip=  await db.dealerShipInfo.create({
                 data : {
                    workingHours : {
                        create : [
                            {
                                dayOfWeek: "MONDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                              },
                              {
                                dayOfWeek: "TUESDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                              },
                              {
                                dayOfWeek: "WEDNESDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                              },
                              {
                                dayOfWeek: "THURSDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                              },
                              {
                                dayOfWeek: "FRIDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                              },
                              {
                                dayOfWeek: "SATURDAY",
                                openTime: "10:00",
                                closeTime: "16:00",
                                isOpen: true,
                              },
                              {
                                dayOfWeek: "SUNDAY",
                                openTime: "10:00",
                                closeTime: "16:00",
                                isOpen: false,
                              },
                        ]
                    }
                 },
                 include : {
                     workingHours : {
                         orderBy : {
                             dayOfWeek : "asc"
                         }
                     }
                 }
            })
        }
        return {
            success : 'true',
            data : {
                ...dealerShip,
                createdAt: dealerShip.createdAt.toISOString(),
                updatedAt :dealerShip.createdAt.toISOString()
            }
        }
    }
    catch(error){
        throw new Error("Error fetching dealershipinfo " + error.message);
    }
}

export async function saveWorkingHour(workingHours) {

    try {
        const {userId} = await auth();

        if(!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where : {clerkUserId : userId}
        }) 

        if(!user  || user.role !== 'ADMIN') {
            throw new Error("Unauthorized : Admin access required");
        }

        const dealership = await db.dealerShipInfo.findFirst();

        if(!dealership) {
            throw new Error("Dealership info not found");
        }

        await db.workingHour.deleteMany({
            where  :{
                dealershipId : dealership.id
            }
        })
        
        for (const hour of workingHours) {
            await db.workingHour.create({
                data : {
                    dayOfWeek : hour.dayOfWeek,
                    openTime : hour.openTime ,
                    closeTime : hour.closeTime ,
                    isOpen : hour.isOpen,
                    dealershipid : dealership.id
                }
            })
        }
        revalidatePath('/admin/fs');
        revalidatePath('/');

        return {
            success : true 
        }
    }
    catch(error) {    
        throw new Error("Error saving working hours" + error.message);
    }
}

export async function getUsers() {
    try {
        const {userId} = await auth();

        if(!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where : {clerkUserId : userId}
        })

        if(!user  || user.role !== 'ADMIN') {
            throw new Error("Unauthorized : Admin access required");
        }

        const users= await db.user.findMany({
            orderBy : {createdAt : "desc"}
        })

        return {
            success : true ,
            data : users.map(user => ({
                ...user ,
                createdAt : user.createdAt.toISOString(),
                updatedAt : user.updatedAt.toISOString()
            }))
        }
    }   
    catch(error) {
        throw new Error("Error fetching users " + error.message);
    }   
}

export async function updateUserRole(userId , role) {
    try {
        const {userId : adminId} = await auth();

        if(!adminId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where : {clerkUserId: adminId}
        })

        if(!user  || user.role !== 'ADMIN') {
            throw new Error("Unauthorized : Admin access required");
        }

        await db.user.update({
            where : {id :userId},
            data : {role}
        }) 

        return  {
            success : true 
        }
    }
    catch(error) {
        throw new Error("Error update user role " + error.message);
    }
}