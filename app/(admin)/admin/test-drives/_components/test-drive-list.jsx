"use client";
import { getAdminTestDrives, updateTestDrivesStatus } from "@/actions/admin";
import { cancelTestDrive } from "@/actions/test-drive";
import { Input } from "@/components/ui/input";
import useFetch from "@/hooks/use-fetch";

import { CalendarRange, Search ,Loader2 } from "lucide-react";
import React , {useState , useEffect} from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {Button} from '@/components/ui/button';
import TestDriveCard from "@/components/TestDriveCard";


export default function TestDriveList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const {
    loading: fetchingTestDrives,
    fn: fetchTestDrivesFn,
    data: testDrivesData,
    error: testDrivesError,
  } = useFetch(getAdminTestDrives);

  const {
    loading: updatingStatus,
    fn: updateStatusFn,
    data: updateResult,
    error: updateError,
  } = useFetch(updateTestDrivesStatus);

  const {
    
    loading: cancelling,
    fn: cancelTestDriveFn,
    data: cancelResult,
    error: cancelError,
  } = useFetch(cancelTestDrive);

  useEffect(() => {
    if(testDrivesError) {
      toast.error('Error in fetching');
      return;
    }
    if(updateError) {
      toast.error('Error in updating ');
      return;
    }
    if(cancelError) {
      toast.error('Error in cancelling');
      return;
    }
  }, [testDrivesError , updateError , cancelError])

  useEffect(() => {
    if(updateResult?.success) {
      toast.success('Test drive status updated successfully');
      return;
    }
    if(cancelResult?.success) {
      toast.success('Test drive cancelled successfully');
      return;
    }
  }, [updateResult , cancelResult])

  useEffect(() => {
    fetchTestDrivesFn({ search, status: statusFilter });
    console.log(testDrivesData)
  }, [search, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchTestDrivesFn({ search, status: statusFilter });
  };
  return (
    <div className = 'space-y-4'>
      <div className="flex flex-col sm:flex-row gap-4 w-full items-start sm:items-center justify-between ">
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
          className="w-full sm:w-48"
        >
          <SelectTrigger>
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem>All Statuses</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
            <SelectItem value="NO_SHOW">No Show</SelectItem>
          </SelectContent>
        </Select>

        <form onSubmit={handleSearchSubmit} className = 'flex w-full'>
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              type="search"
              placeholder="Search by car or customer..."
              className="pl-9 w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button type="submit" className="ml-2">
            Search
          </Button>
        </form>
      </div>

      <Card className= 'mt-4 '>
        <CardHeader>
          <CardTitle className = 'flex items-center gap-2 '>
              <CalendarRange className = 'h-5 w-5' />
              Test Drive Bookings 
          </CardTitle>
          <CardDescription>
              Manage all test drives reservations and update their status 
          </CardDescription>
        </CardHeader>
        <CardContent>
          {
              fetchingTestDrives && !testDrivesData ? (
                <div className = 'flex justify-center items-center py-12 '>
                    <Loader2 className = 'h-8 w-8 animate-spin text-gray-400' />
                </div>
              )
              : <div className = 'space-y-4'>
                  {
                      testDrivesData?.data?.map(booking => (
                          <div key = {booking.id} className = 'relative'>
                              <TestDriveCard booking = {booking} onCancel = {cancelTestDriveFn} isAdmin = {true} isCancelling = {cancelling}  />
                          </div>
                      ))
                  }
              </div>
          } 
        </CardContent>
       
      </Card>
    </div>
  );
}
