import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import bcrypt from "bcryptjs";
import sendVerificationEmails from "@/src/helpers/sendVerificationEmails";
import { any } from "zod";

export async function POST(request: Request) {
    await dbConnect();
    try {
        const { username, email, password } = await request.json();
        const existingUserVerifiedByUserName = await UserModel.findOne({ username, isVerified: true })


        if (existingUserVerifiedByUserName) {     //if user already exists
            return Response.json({
                success: false,
                message: "User already exists"
            }, {
                status: 400
            })
        }
        const existingUserVerifiedByEmail = await UserModel.findOne({ email, isVerified: true })

        //! Here im creating verifycode
        const verifycode = Math.floor(100000 + Math.random() * 900000).toString()

        if (existingUserVerifiedByEmail) {       //checks if the user exists and is verified by email

            if (existingUserVerifiedByEmail.isVerified) {  //if user exists and verified by email too
                return Response.json({                   // user already exists and good to go
                    success: false,
                    message: "User already exists"
                }, {
                    status: 400
                })
            }
            else {                                    // if user is created but not verified
                const hashedPassword = await bcrypt.
                    hash(password, 10)
                existingUserVerifiedByEmail.password = hashedPassword
                existingUserVerifiedByEmail.verifycode = verifycode
                existingUserVerifiedByEmail.verifCodeExpiry = new Date()
                existingUserVerifiedByEmail.verifCodeExpiry.setHours(existingUserVerifiedByEmail.verifCodeExpiry.getHours() + 1)
                await existingUserVerifiedByEmail.save()
            }

        }
        else {
            const hashedPassword = await bcrypt.hash(password, 10)
            const expiryDate = new Date()
            expiryDate.setHours(expiryDate.getHours() + 1)
            const newUser = new UserModel({
                username,
                email,
                password: hashedPassword,
                verifycode,
                verifCodeExpiry: expiryDate,
                isVerified: false,
                isAcceptingMessage: true,
                messages: [],
                createdAt: new Date(),

            })
            //saving user
            await newUser.save()


        }

        //email verification
        const emailResponse = await sendVerificationEmails(email, username, verifycode)
        if (!emailResponse) {
            return Response.json({
                success: false,
                message: "Error sending verification email"
            }, {
                status: 500
            })
        }
        return Response.json({
            success: true,
            message: "Verification email sent successfully"
        }, {
            status: 201
        })

    } catch (error: any) {
        console.log("Error registering messages", error)
        return Response.json({
            success: false,
            message: "Error registering messages"
        }, {
            status: 500
        })
    }
}