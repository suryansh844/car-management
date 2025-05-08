import {
  SignedOut,
  SignedIn,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowLeft, CarFront, Heart, Layout } from "lucide-react";
import { checkUser } from "@/lib/checkUser";
export default async function Header({ isAdminPage = false }) {
  const user = await checkUser();
  const isAdmin = user?.role === "ADMIN";
  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b ">
      <nav className="mx-auto px-4 py-4 flex items-center justify-between ">
        <Link href={isAdminPage ? "/admin" : "/"}>
          <Image
            src={"/logo.png"}
            alt="Vehiql logo"
            width={200}
            height={200}
            className="h-1/2 w-auto object-contain "
          />
        </Link>

        <div className="flex items-center space-x-4 ">
          {isAdminPage ? <>
              
            <Link href="/">
              <Button variant = 'outline' className = 'p-4 font-normal '>
                <ArrowLeft size={20} />
                <span className="hidden md:inline ">Back to App </span>
              </Button>
            </Link>

          </> :  <SignedIn>
            <Link href="/saved-cars">
              <Button className="p-4 font-normal ">
                <Heart size={20} />
                <span className="hidden md:inline ">Saved Cars</span>
              </Button>
            </Link>

            {!isAdmin ? (
              <Link href="/reservations">
                <Button variant="outline" className="p-4 font-normal ">
                  <CarFront size={20} />
                  <span className="hidden md:inline ">My Reservations</span>
                </Button>
              </Link>
            ) : (
              <Link href="/admin">
                <Button variant="outline" className="p-4 font-normal ">
                  <Layout size={20} />
                  <span className="hidden md:inline ">Admin Portal </span>
                </Button>
              </Link>
            )}
          </SignedIn>}

          <SignedOut>
              <SignInButton forceRedirectUrl="/">
                    <Button variant= 'outline'>Login</Button>
              </SignInButton>
          </SignedOut>
            
            <SignedIn>
                <UserButton 
                    appearance={{
                        elements : {
                            avatarBox : "w-10 h-10"
                        }
                    }}
                />
            </SignedIn>
        </div>
      </nav>
    </header>
  );
}
