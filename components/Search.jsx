"use client";
import { Camera, Upload } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner";
import {useRouter} from 'next/navigation';
import {processImageSearch} from '@/actions/home';
import useFetch from '@/hooks/use-fetch';
export default function HomeSearch() {
  const [searchTerm, setSearchTerm] = useState();
  const [isImageSearchActive, setIsImageSearchActive] = useState();
  const [imagePreview, setImagePreview] = useState("");
  const [searchImage, setSearchImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);


  const router = useRouter()

  const {
    loading : isProcessing ,
    fn : processImageFn,
    data: processResult,
    error : processError
  } = useFetch(processImageSearch);

  const handleTextSubmit = async(e) => {
    e.preventDefault();
    if(!searchTerm) {
      toast.error("Please enter a search term");
      return;
    }
    router.push(`/cars?search=${encodeURIComponent(searchTerm)}`)
  };
  const handleImageSearch = async (e) => {
    e.preventDefault()
    if(!searchImage) {
      toast.error("Please upload an image first");
      return;
    }
    // add ai logic 
    await processImageFn(searchImage);
  };

  useEffect(() => {
    if(processError) {

      toast.error(`Failed to analyze the image ` + processError.message || "Unknown Error");
    }
  }, [processError])
  useEffect(() => {
    if(processResult?.success) {
      const params = new URLSearchParams();

      if(processResult.data.make) params.set("make" , processResult.data.make);
      if(processResult.data.bodyType) params.set('bodyType' , processResult.data.bodyType);
      if(processResult.data.color) params.set('color' , processResult.data.color);

      router.push(`/cars?${params.toString()}`);
      toast.success('Image processed successfully');
    } 
  }, [processResult])
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];

    if (file) {
      console.log(file);
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }

      setIsUploading(true);
      setSearchImage(file);

      const reader = new FileReader();

      reader.onloadend = () => {
        setImagePreview(reader.result);
        setIsUploading(false);
        toast.success("Image uploaded successfully");
      };

      reader.onerror = (err) => {
        setIsUploading(false);
        toast.error("Failed to read the image");
      };
      reader.readAsDataURL(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept: {
        "image/*": [".jpeg", ".jpg", ".png"],
      },
      maxFiles: 1,
    });

  return (
    <div className="container mx-auto ">
      <form onSubmit={handleTextSubmit}>
        <div className="relative flex items-center ">
          <Input
            type="text"
            placeholder="Enter make, model or use AI Image Search.."
            onChange={() => setSearchTerm(e.target.value)}
            className="pl-10 pr-12 py-6 w-full rounded-full border-gray-300 bg-white/95 backdrop-blur-sm "
          />
          <div className="absolute right-[100px]  ">
            <Camera
              size={35}
              onClick={() => setIsImageSearchActive(!isImageSearchActive)}
              className="cursor-pointer rounded-xl p-1.5"
              style={{
                background: isImageSearchActive ? "black" : "",
                color: isImageSearchActive ? "white" : "",
              }}
            />
          </div>
          <Button type="submit" className="absolute right-2 rounded-full">
            Search
          </Button>
        </div>
      </form>

      {isImageSearchActive && (
        <div className="mt-4">
          <form onSubmit={handleImageSearch}>
            <div className="border-2 border-dashed border-gray-200 rounded-3xl p-6 text-center ">
              {imagePreview ? (
                <div className="flex flex-col items-center ">
                  <img
                    src={imagePreview}
                    alt="Car preview"
                    className="h-40 object-contain mb-4"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchImage(null);
                      setImagePreview("");
                      toast.info("image removed");
                    }}
                  >
                    Remove Image
                  </Button>
                </div>
              ) : (
                <div {...getRootProps()}>
                  <div className="flex flex-col items-center ">
                    <input {...getInputProps()} />
                    <Upload className="h-12 w-12 text-center text-gray-400 mb-2 " />
                    <p className="text-white mb-2 ">
                      {isDragActive && !isDragReject
                        ? "Leave the file here to upload"
                        : "Drag and drop a car image or click to select"}
                    </p>
                    {isDragReject && (
                      <p className="text-red-500 mb-2 ">Invalid image type </p>
                    )}
                    <p className="text-gray-400 text-sm">
                      Supports: JPG, PNG (max 5MB){" "}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {imagePreview && (
              <Button type="submit"  className="my-4 w-full" disabled={isUploading || isProcessing}>
                {isUploading ? "Uploading..." :isProcessing ? "Analyzing Image...":  "Search with this image"}
              </Button>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
