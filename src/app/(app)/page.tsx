'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/src/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { messages } from '@/src/lib/messages';
import { Button } from '@/src/components/ui/button';
import axios, { AxiosError } from 'axios';
import { useForm } from "react-hook-form"
import { useParams } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import { ApiRespone } from '@/src/types/ApiRespone';
import { toast } from 'sonner';


export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  type FormValues = {
    content: string
  }
  const form = useForm<FormValues>()
  const params = useParams()
  const username = params.username
  const {data:session}=useSession()

  const onSubmit = async (data: FormValues) => {
    
    if(!session){
      signIn()
      return
    }
    try {
      setIsLoading(true)
      await axios.post('/api/send-message', {
        username,
        content: data.content
      })
       form.reset()
    } catch (error) {
      console.log("Error sending messages")
      const axiosError = error as AxiosError<ApiRespone>;
         let errorMessage=axiosError.response?.data.message
         toast.error(errorMessage) 
         
    }
    finally{
      setIsLoading(false)
    }
  }

  return (
    <main className="grow flex flex-col items-center justify-center bg-gray-950 text-white min-h-screen overflow-hidden relative">
      <section className="relative w-full py-20 md:py-32 flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] opacity-50 z-0 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[80px] opacity-40 z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center rounded-full border border-gray-700 bg-gray-900/50 backdrop-blur-xl px-3 py-1 text-sm text-gray-400 mb-4 hover:bg-gray-800 transition-colors cursor-default">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2"></span>
            v1.0 is now live
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-tight">
            Dive into your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-purple-500 to-pink-500">
              Feedback
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed tracking-wide">
            True Feedback is the intelligent platform to collect, organize, and analyze customer insights. Build products people love.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <Link href="/dashboard">
              <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5 active:scale-95">
                Go to Dashboard
              </button>
            </Link>


            <Link href="/sign-up">
              <button className="px-8 py-4 bg-gray-900 border border-gray-700 text-white rounded-full font-bold text-lg hover:bg-gray-800 hover:border-gray-600 transition-all duration-300 backdrop-blur-md active:scale-95">
                Get Started
              </button>
            </Link>
          </div>
        </div>
        <div className="relative py-20 w-full max-w-sm">
          <input
            type="text"
            placeholder="Write anonymous feedback..."
            className="w-full px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all backdrop-blur-xl"
            {...form.register('content')}
          />
          <Button onClick={form.handleSubmit(onSubmit)} disabled={isLoading} className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 active:scale-95 shadow-lg shadow-purple-500/25">
            Send
          </Button>

        </div>
      </section>

      {/* Carousel Section */}
      <section className="w-full py-20 bg-gray-900/30 backdrop-blur-sm border-t border-gray-800/50 flex flex-col items-center">


        <Carousel
          plugins={[Autoplay({ delay: 3000 })]}
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full max-w-5xl px-4"
        >
          <CarouselContent className="-ml-4">
            {messages.map((message, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full bg-gray-900/40 border-gray-800 backdrop-blur-md hover:bg-gray-800/60 transition-colors duration-300">
                    <CardHeader>
                      <CardTitle className="text-xl text-blue-400 font-bold">{message.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col justify-between h-[150px]">
                      <span className="text-gray-300 font-medium leading-relaxed">"{message.content}"</span>
                      <div className="text-sm text-gray-500 mt-4 flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        Verified User
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="left-[-50px] bg-gray-900/50 border-gray-700 hover:bg-gray-800 text-white" />
            <CarouselNext className="right-[-50px] bg-gray-900/50 border-gray-700 hover:bg-gray-800 text-white" />
          </div>
        </Carousel>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-gray-800 bg-gray-950 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            © 2024 True Feedback. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
