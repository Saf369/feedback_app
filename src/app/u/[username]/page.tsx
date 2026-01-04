"use client"

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import axios, { AxiosError } from 'axios';
import { toast } from 'sonner';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';

import Link from 'next/link';
import { Loader2 } from 'lucide-react'; // Assuming lucide-react is installed

export default function ProfilePage() {
    const params = useParams();
    const username = params.username as string;

    const [isLoading, setIsLoading] = useState(false);
    const [isSuggestLoading, setIsSuggestLoading] = useState(false);
    const [suggestedMessages, setSuggestedMessages] = useState<string[]>([]);

    const form = useForm<{ content: string }>();

    const onSubmit = async (data: { content: string }) => {
        if (!data.content) {
            toast.error("Please enter a message");
            return;
        }

        setIsLoading(true);
        try {
            await axios.post('/api/send-message', {
                username,
                content: data.content
            });
            console.log("usernam",username)
            console.log(data.content)
            toast.success("Message sent successfully!");
            form.reset();
        } catch (error) {
            const axiosError = error as AxiosError<{ message: string }>;
            toast.error(axiosError.response?.data?.message || "Failed to send message");
        } finally {
            setIsLoading(false);
        }
    };

    const fetchSuggestedMessages = async () => {
        setIsSuggestLoading(true);
        try {
            const response = await axios.post('/api/suggest-messages');
            // API returns { success: true, text: "msg1||msg2||msg3" }
            if (response.data.success) {
                const messages = response.data.text.split('||');
                setSuggestedMessages(messages);
            } else {
                toast.error("Failed to fetch suggestions");
            }
        } catch (error) {
            console.error("Error fetching suggestions:", error);
            toast.error("Error fetching suggestions");
        } finally {
            setIsSuggestLoading(false);
        }
    };

    const handleSuggestionClick = (message: string) => {
        form.setValue('content', message);
    };

    return (
        <div className="min-h-screen bg-white text-black p-6 flex flex-col items-center">
            <div className="max-w-4xl w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Public Profile Link</h1>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-xl font-semibold">Send Anonymous Message to @{username}</h2>
                        <textarea
                            placeholder="Write your anonymous message here..."
                            className="w-full h-32 px-4 py-3 bg-white border border-gray-300 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black transition-all resize-none"
                            {...form.register('content')}
                        />
                    </div>

                    <div className="flex justify-center">
                        <Button
                            onClick={form.handleSubmit(onSubmit)}
                            disabled={isLoading}
                            className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                "Send It"
                            )}
                        </Button>
                    </div>
                </div>

                <div className='flex justify-center my-6'>
                    <Button
                        onClick={fetchSuggestedMessages}
                        disabled={isSuggestLoading}
                        className="bg-white hover:bg-gray-100 text-black border border-gray-300"
                    >
                        {isSuggestLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Loading...
                            </>

                        ) : "Suggest Messages"}
                    </Button>
                </div>


                <div className="space-y-4">
                    <div className="text-lg font-semibold mb-2 text-black">Click on any message below to select it</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {suggestedMessages.map((message, index) => (
                            <Card
                                key={index}
                                className="bg-white border-gray-300 cursor-pointer hover:bg-gray-100 transition-colors"
                                onClick={() => handleSuggestionClick(message)}
                            >
                                <CardHeader>
                                    <CardTitle className="text-base font-normal text-black">
                                        {message}
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                        ))}
                        {suggestedMessages.length === 0 && !isSuggestLoading && (
                            <div className="col-span-1 md:col-span-2 text-center text-gray-500 italic">
                                No suggestions yet. Click the button above!
                            </div>
                        )}
                    </div>
                </div>

                
            </div>
        </div>
    );
}