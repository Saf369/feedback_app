'use client'

import { Message } from '@/src/model/User'
import { AcceptMessageSchema } from '@/src/Schemas/acceptMessageSchema'
import { ApiRespone } from '@/src/types/ApiRespone'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { useSession } from 'next-auth/react'
import React, { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/src/components/ui/button'
import MessageCard from '@/src/components/MessageCard'
import { Switch } from '@/src/components/ui/switch'
import { Separator } from '@/src/components/ui/separator'


const Dashboard = () => {
    const [messages, setMessages] = useState<Message[]>([])
    const [Loading, setIsLoading] = useState(false)
    const [isSwitchLoading, setIsSwitchLoading] = useState(false)
    const handleMessage = (messageId: string) => {
        setMessages(messages.filter((message) => String(message._id) !== messageId))
    }
    const { data: session } = useSession()
    const form = useForm({
        resolver: zodResolver(AcceptMessageSchema)
    })
    const { register, watch, setValue } = form;

    const acceptMessage = watch('acceptMessages')

    const fetchAcceptMessage = useCallback(async () => {
        setIsSwitchLoading(true)
        try {
            const response = await axios.get('/api/accept-messages')
            setValue('acceptMessages', response.data.isAcceptingMessage)
        } catch (error) {
            console.log("Error in accepting messages")
            const axiosError = error as AxiosError<ApiRespone>;
            let errorMessage = axiosError.response?.data.message
            toast.error(errorMessage)

        }
        finally {
            setIsSwitchLoading(false)
        }
    }, [setValue])

    const fetchMessages = useCallback(async (refresh: Boolean = false) => {
        setIsSwitchLoading(true)
        setIsLoading(true)
        try {
            const response = await axios.get('/api/get-messages')
            setMessages(response.data.messages || [])

            if (refresh) {
                toast.success("showing latest messages")
            }
        } catch (error) {
            console.log("Error in getting messages")
            const axiosError = error as AxiosError<ApiRespone>;
            let errorMessage = axiosError.response?.data.message
            toast.error(errorMessage)


        }
        finally {
            setIsSwitchLoading(false)
            setIsLoading(false)

        }

    }, [setIsLoading, setMessages])

    useEffect(() => {
        if (!session || !session.user) return
        fetchMessages()
        fetchAcceptMessage()

    }, [session, setValue, fetchAcceptMessage, fetchMessages])

    const handleSwitchChange = async () => {
        try {
            const response = await axios.post<ApiRespone>('/api/accept-messages', {
                acceptMessages: !acceptMessage
            })
            setValue('acceptMessages', !acceptMessage)
            toast.success(response.data.message)

        } catch (error) {
            const axiosError = error as AxiosError<ApiRespone>;
            let errorMessage = axiosError.response?.data.message
            toast.error(errorMessage)
        }

    }
    const { username } = session?.user || {}
    const [baseUrl, setBaseUrl] = useState('');

    useEffect(() => {
        setBaseUrl(`${window.location.protocol}//${window.location.host}`);
    }, []);

    const profileUrl = `${baseUrl}/u/${username}`;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(profileUrl);
        toast.success("Profile URL copied to clipboard");
    };

    if (!session || !session.user) {
        return <div>Please Login</div>
    }

    return (
        <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl">
            <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>

            <div className="mb-4">
                <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>
                <div className="flex items-center">
                    <input
                        type="text"
                        value={profileUrl}
                        disabled
                        className="input input-bordered w-full p-2 mr-2 bg-gray-100 rounded-md border border-gray-300 text-gray-900"
                    />
                    <Button onClick={copyToClipboard}>Copy</Button>
                </div>
            </div>

            <div className="mb-4 flex items-center gap-2">
                <Switch
                    {...register('acceptMessages')}
                    checked={acceptMessage}
                    onCheckedChange={handleSwitchChange}
                    disabled={isSwitchLoading}
                />
                <span className="ml-2 font-medium">
                    Accept Messages: {acceptMessage ? 'On' : 'Off'}
                </span>
            </div>

            <Separator className="my-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {messages.length > 0 ? (
                    messages.map((message) => (
                        <MessageCard
                            key={String(message._id)} //TODO
                            message={message}
                            onMessageDelete={handleMessage}
                        />
                    ))
                ) : (
                    <div className="col-span-1 md:col-span-2 text-center text-gray-500">
                        No messages to display.
                    </div>
                )}
            </div>
        </div>
    )
}

export default Dashboard