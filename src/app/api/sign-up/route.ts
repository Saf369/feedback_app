import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import bcrypt from "bcryptjs";

import sendVerificationEmails from "@/src/helpers/sendVerificationEmails";

export async function POST(request:Request){
    await dbConnect();
    try {
        const {username,email,password}=await request.json();
        
    } catch (error) {
        console.log("Error registering messages",error)
        return Response.json({
            success:false,
            message:"Error registering messages"
        },{
            status:500
        })
    }
}