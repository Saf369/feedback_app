'use client'

import { Button } from '@/src/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/src/components/ui/form'
import { Input } from '@/src/components/ui/input'
import dbConnect from '@/src/lib/dbConnect'
import { signUpSchema } from '@/src/Schemas/signUpSchema'
import { verifySchema } from '@/src/Schemas/verifySchema'
import { ApiRespone } from '@/src/types/ApiRespone'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'
import {  useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

const VerifyAccount = () => {
  const router=useRouter()
  const params=useParams<{username:string}>() 
    const form = useForm<z.infer<typeof verifySchema>>({
      resolver: zodResolver(verifySchema),
     
    })
    
    const onSubmit=async(data:z.infer<typeof verifySchema>)=>{
         try {
           const response=await axios.post('/api/verify-email',{
            username:params.username,
            code: data.code
          })
          console.log(response)
          toast.success("Success")
          router.replace('/sign-in')

         } catch (error) {
          console.log("Error verifying email",error)
           const axiosError = error as AxiosError<ApiRespone>;
           let errorMessage=axiosError.response?.data.message
           toast.error(errorMessage) 

          
         }

    }

  return (
    <div className="flex justify-center items-center text-black min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 text-black bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Verify Your Account
          </h1>
          <p className="mb-4">Enter the verification code sent to your email</p>
        </div>
        <div>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Verify Code</FormLabel>
              <FormControl>
                <Input placeholder="code" {...field}
                value={field.value || ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className='text-center'>
        <Button type="submit">Submit</Button>
        </div>
      </form>
    </Form>
        </div>
      </div>
    </div>
  )
}

export default VerifyAccount