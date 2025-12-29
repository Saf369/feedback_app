import NextAut from "next-auth"; 
import {nextAuthOptions} from "@/auth"

const handler=NextAut(nextAuthOptions)
export {handler as GET,handler as POST}