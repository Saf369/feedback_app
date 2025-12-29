import mongoose,{Schema,Document} from "mongoose";

 export interface Message extends Document{
    content:string;
    createdAt:Date;
}
 
const MessageSchema:Schema<Message>=new Schema({
    content:{ type:String,required:true},
    createdAt:{type:Date,required:true,default:Date.now}
})

 export interface User extends Document{
    username:string;
    email:string;
    password:string;
    verifycode:string;
    verifCodeExpiry:Date;
    isVerified:boolean;
    isAcceptingMessage:boolean;
    messages:Message[];
    createdAt:Date;
}

const UserSchema:Schema<User>=new Schema({
    username:{ type:String,required:[true,"Username is required"],unique:true,trim:true},
    email:{type:String,
        required:[true,"Email is required"],
        unique:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            "Please provide a valid email address"]},
    password:{type:String,required:[true,"Password is required"],trim:true},
    verifycode:{type:String,required:[true,"Verification code is required"],trim:true},
    verifCodeExpiry:{type:Date,required:[true,"Verification code expiry is required"]},
    isVerified:{type:Boolean,required:[true,"Verification status is required"],default:false},
    isAcceptingMessage:{type:Boolean,required:true},
    messages:{type:[MessageSchema],default:[]},
    createdAt:{type:Date,required:true,default:Date.now}
})

const UserModel=(mongoose.models.User as mongoose.Model<User>)||mongoose.model<User>("User",UserSchema)
   
export default UserModel;