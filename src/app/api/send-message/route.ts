import UserModel from "@/src/model/User";
import dbConnect from "@/src/lib/dbConnect";
import { Message } from "@/src/model/User";
import { success } from "zod";

export async function POST(request:Request){
   await dbConnect()

   const{username,content}=await request.json()
   try {
    const user= await UserModel.findOne({username})
    if(!user){
          return Response.json({
              success: false,
              message: "user not found"
          }, {
              status: 404
          })
        }

          if(!user?.isAcceptingMessage){
            return Response.json({
                success:false,
                message:"not authenticated"

            },{status:403})
          }
        
          const newMessage={content,createdAt:new Date() }
          user.messages.push(newMessage as Message)
          await user.save()
          console.log(newMessage)
         return Response.json({
              success: true,
              message: "message sent successfully"
          }, {
              status: 200
          }) 
         
          

    
   } catch (error) {
      return Response.json({
              success: false,
              message: "Error sending message"
          }, {
              status: 500
          })
    
   }

}