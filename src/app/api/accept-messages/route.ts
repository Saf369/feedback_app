import { nextAuthOptions } from "@/auth";
import { getServerSession } from "next-auth";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { User } from "next-auth";


export async function POST(request:Request){
    await dbConnect 
      const session =await getServerSession(nextAuthOptions)
         const user:User=session?.user
        if(!session||!user){
                return Response.json({
            success: false,
            message: "Not authenticated"
        }, {
            status: 401
        })
        }
        const userId=user._id
        const{acceptMessages}=await request.json()
    try {
        const updatedUser=await UserModel.findByIdAndUpdate(userId,{
            isAcceptingMessage:acceptMessages
        },{new:true})
        if(!updatedUser){
               return Response.json({
            success: false,
            message: "didnt got the updated user for messaging"
        }, {
            status: 401
        })

        }
           return Response.json({
            success: true,
            message: "User authentication Successfull",updatedUser
        }, {
            status: 200
        })


      

    } catch (error) {
          return Response.json({
            success: false,
            message: "not authenticated messages"
        }, {
            status: 500
        })
        
    }
}

export async function GET(request:Request) {
       const session =await getServerSession(nextAuthOptions)
         const user:User=session?.user
        if(!session||!user){
                return Response.json({
            success: false,
            message: "Not authenticated"
        }, {
            status: 401
        })
        }
        const userId=user._id
       try {
         const foundUser=await UserModel.findById(userId)
           if(!foundUser){
               return Response.json({
            success: false,
            message: "user not found"
        }, {
            status: 404
        })
    }
      
       return Response.json({
            success: true,
            message: "user  found",
            isAccpetingMessages:foundUser.isAcceptingMessage
        }, {
            status: 200
        })
        
       } catch (error) {
        console.log(error)
        return Response.json({
             success: false,
            message: "Error getting user"
        }, {
            status: 500  
        })
        
       }


    
}