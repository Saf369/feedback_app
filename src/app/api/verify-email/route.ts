import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import z, { success } from "zod";
import { userNameValidation } from "@/src/Schemas/signUpSchema";

export async function POST(request: Request) {
  await dbConnect()
  try {
    const { username, code } = await request.json()

    const decodedUserName = decodeURIComponent(username)
    const user = await UserModel.findOne({ username: decodedUserName })

    if (!user) {
      return Response.json({
        success: false,
        message: "User not found"

      }, { status: 400 })
    }
    const isCodeValid = user.verifycode === (code as String);
    const isCodeNotExpired = new Date(user.verifCodeExpiry) > new Date()

    if (isCodeValid && isCodeNotExpired) {
      user.isVerified = true;
      await user.save()

      return Response.json({
        success: true,
        message: "Account verified successfully"
      }, { status: 200 })

    } else if (!isCodeNotExpired) {
      return Response.json({
        success: false,
        message: "Verification code has expired, please sign up again to get a new code"
      }, { status: 400 })
    } else {
      // Code is incorrect
      console.log("Verification failed. Expected:", user.verifycode, "Received:", code);
      return Response.json({
        success: false,
        message: "Error in code  &&   Incorrect verification code"
      }, { status: 400 })
    }

  } catch (error) {
    console.error("Error verifying email:", error)
    return Response.json({
      success: false,
      message: "Error verifying email",
    }, { status: 500 }
    )
  }
}