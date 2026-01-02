import { nextAuthOptions } from "@/auth";
import { getServerSession } from "next-auth";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { User } from "next-auth";
import mongoose from "mongoose";


export async function DELETE(request: Request, { params }: { params: { messageid: string } }) {
    const messageId = params.messageid
    await dbConnect()
    const session = await getServerSession(nextAuthOptions)
    const user: User = session?.user
    if (!session || !user) {
        return Response.json({
            success: false,
            message: "Not authenticated"
        }, {
            status: 401
        })
    }

    try {
       const updatedResult=  await UserModel.updateOne(
            { _id: user._id },
            { $pull: { messages: { id: messageId } } })
         if(updatedResult.modifiedCount==0){
             return Response.json({
            success: false,
            message: "Message not found or already deleted"
        }, {
            status: 404
        })
         }
            return Response.json({
            success: true,
            message: "Message successfully deleted"
        }, {
            status: 200
        })   

    } catch (error) {
           return Response.json({
            success: false,
            message: "Error in delete message route"
        }, {
            status:500
        })

    }
}