'use client'
import React, { useEffect, useState } from 'react'
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, SubmitHandler, useForm } from "react-hook-form"
import { useDebounceValue } from 'usehooks-ts'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { signUpSchema } from '@/src/Schemas/signUpSchema'
import axios, { AxiosError } from "axios"
import { ApiRespone } from '@/src/types/ApiRespone'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/src/components/ui/form'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'

const page = () => {
  const [username, setUsername] = useState('')
  const [usernameMessage, setUsernameMesaage] = useState('')
  const [isCheckingUsername, setIsCheckingUsername] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [debouncedUsername, setdebouncedUsername] = useDebounceValue(username, 500)
  const router = useRouter()
  //*form
  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: "",
      email: "",
      password: ""
    }
  })

  useEffect(() => {
    const checkUsernameUnique = async () => {
      if (debouncedUsername) {
        setIsCheckingUsername(true)
        setUsernameMesaage('')
        try {
          const res = await axios.get(`/api/check-username-unique?username=${debouncedUsername}`)
          console.log(res)
          console.log("response message",res.data.message)
          
          setUsernameMesaage(res.data.message)
        } catch (error) {
          const axiosError = error as AxiosError<ApiRespone>;
          setUsernameMesaage(axiosError.response?.data.message ??
            "Error checking Username")
        }
        finally {
          setIsCheckingUsername(false)
        }


      }
    }
    checkUsernameUnique()
  }, [debouncedUsername])

  const onSubmit= async(data:z.infer<typeof signUpSchema>) => {
    setIsSubmitting(true)
    try {
      const response=await axios.post<ApiRespone>('/api/sign-up',data)
      toast.success("Success")
      router.replace(`/verify-email/${username}`)
      setIsSubmitting(false)

      
    } catch (error) {
      console.log("Error in signup")
        const axiosError = error as AxiosError<ApiRespone>;
         let errorMessage=axiosError.response?.data.message
         toast.error(errorMessage) 
         
          
      
    }
    finally{
        setIsSubmitting(false)
    }

  }

  return (
    <div className="flex justify-center items-center text-black min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 text-black bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join True Feedback
          </h1>
          <p className="mb-4">Sign up to start your anonymous adventure</p>
        </div>
        <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="username" {...field}
                onChange={(e)=>{
                  field.onChange(e)
                  setUsername(e.target.value)
                }} />
              
              </FormControl>
                {
                    isCheckingUsername && <Loader2 className='animate-spin'/>
                }
                <p className={`text-sm ${usernameMessage === "Username is unique" ? 
                    'text-green-500' : 'text-red-500'}`}>
                  {usernameMessage}
                </p>
               
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="email" {...field}
               />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="Password" type="password" {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-center">

        <Button type="submit"  disabled={isSubmitting}>
          {
            isSubmitting?(
               <>
               <Loader2 className='mr-2 h-4 w-4 animate-spin'/> please wait
               </>
            ):('Signup')
          }</Button>
          </div>
      </form>
    </Form>
        <div className="text-center mt-4">
          <p>
            Already a member?{' '}
            <Link href="/sign-in" className="text-blue-600  hover:text-blue-800">
              Sign in
            </Link>
          </p>
        </div>

      </div>
    </div>
  )
}

export default page