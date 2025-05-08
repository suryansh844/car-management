import CarCard from "@/components/CarCard";
import HomeSearch from "@/components/Search";
import { Button } from "@/components/ui/button";
import { Calendar, Car, ChevronRight, Shield } from "lucide-react";
import Image from "next/image";
import { bodyTypes, carMakes, faqItems } from "../lib/data";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import {getFeaturedCars} from '@/actions/home';
export default async function Home() {

  const featuredCars = await getFeaturedCars();
  
  return (
    <div className="pt-24 flex flex-col ">
      <section className="relative py-16 md:py-28 dotted-background ">
        <div className="text-center mx-auto max-w-full ">
          <div className="mb-8">
            <h1 className="text-5xl text-8xl mb-4 gradient-title ">
              Find your dream car with vehiql ai{" "}
            </h1>
            <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto ">
              Advanced ai car search and test drive from thousands of vehicles
            </p>
          </div>

          <HomeSearch />
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 ">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold ">Featured Cars</h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                View All <ChevronRight className="ml-1 h-4 w-4 " />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
            {featuredCars?.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 ">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold ">Browse By Make </h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                View All <ChevronRight className="ml-1 h-4 w-4 " />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 ">
            {carMakes.map((make) => {
              return (
                <Link
                  key={make.name}
                  href={`/cars?make=${make.name}`}
                  className="bg-white rounded-lg shadow p-4 text-center hover:shadow-md transition cursor-pointer "
                >
                  <div className="h-16 w-auto mb-2 relative">
                    <Image
                      src={make.image}
                      alt={make.name}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <h3 className="text-xl font-medium ">{make.name} </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12 ">
            Why Choose our Platform
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="text-center ">
              <div className="bg-blue-100 text-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 ">
                <Car className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2 ">Wide selection</h3>
              <p className="text-gray-600 ">
                Thousands of verified from trusted dealerships and private
                sellers
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 text-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Test Drive</h3>
              <p className="text-gray-600">
                Book a test drive online in minutes, with flexible scheduling
                options.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-sblue-100 text-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure Process</h3>
              <p className="text-gray-600">
                Verified listings and secure booking process for peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 ">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold ">Browse By Body Type </h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                View All <ChevronRight className="ml-1 h-4 w-4 " />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4  gap-4 ">
            {bodyTypes.map((type) => {
              return (
                <Link
                  key={type.name}
                  href={`/cars?bodyType=${type.name}`}
                  className="relative group cursor-pointer "
                >
                  <div className=" overflow-hidden rounded-lg flex h-28 mb-4 relative">
                    <Image
                      src={type.image}
                      alt={type.name}
                      fill
                      className="object-contain group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-lg flex items-end ">
                    <h3 className="text-white pl-4 pb-2 text-xl font-bold ">
                      {type.name}{" "}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 ">
        <div className="container mx-auto px-4 ">
          <h2 className="text-2xl font-bold text-center mb-8 ">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible>
            {faqItems.map((faq, index) => (
              <AccordionItem key={index} value={`item ${index} `}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="dotted-background py-16 text-white ">
        <div className="container mx-auto px-4 text-center ">
          <h2 className="text-3xl font-bold mb-4">
            Ready to find your dream car
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto ">
            Join thousands of satisfied customers who found therir product
            vehicle through our platform{" "}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/cars">View All Cars </Link>
            </Button>
            <SignedOut>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/sign-up">Sign Up Now </Link>
              </Button>
            </SignedOut>
          </div>
        </div>
      </section>
    </div>
  );
}
