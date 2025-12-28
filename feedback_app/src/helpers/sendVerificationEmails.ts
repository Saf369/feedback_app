import { resend } from "@/src/lib/resend";
import VerificationEmail from "@/emails/VerificationEmail";
import { ApiRespone } from "../types/ApiRespone"

export default async function sendVerificationEmails(
    email: string,
    username: string,
    verifycode: string
): Promise<ApiRespone> {
    try {

        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: ' feedback app | Verification Code',
            react: VerificationEmail({ username, otp: verifycode }),
        })
    return {
        success: true,
        message: "Email sent successfully"
    }

} catch (emailError: any) {
    console.log("Error  sending Email", emailError)
    return {
        success: false,
        message: "Error  sending Email"
    }
}
}
