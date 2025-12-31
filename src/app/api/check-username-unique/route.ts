import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import z, { success } from "zod";
import { userNameValidation } from "@/src/Schemas/signUpSchema";
import { error } from "console";

const userNameQuerySchema = z.object({       //* calling schema we created with zod           
    username: userNameValidation
})

export async function GET(request: Request) {
    
    await dbConnect()

    try {
       /* 
  const url = new URL("http://localhost:3000/api/user?username=saf&age=25");
  console.log(url);

  const { searchParams } = new URL("http://localhost:3000/api/user?username=saf&age=25");
  const query = {
    username: searchParams.get("username")
  }
  console.log(query);
  URL {
  href: 'http://localhost:3000/api/user?username=saf&age=25',
  origin: 'http://localhost:3000',
  protocol: 'http:',
  username: '',
  password: '',
  host: 'localhost:3000',
  hostname: 'localhost',
  port: '3000',
  pathname: '/api/user',
  search: '?username=saf&age=25',
  searchParams: URLSearchParams { 'username' => 'saf', 'age' => '25' },
  hash: ''
}
{ username: 'saf' }

  
*/
const { searchParams } = new URL(request.url);
const queryParams = {
  username: searchParams.get("username")    //* query param from URL gives(username:"saf")
};

     //* now its validation time
     const result=userNameQuerySchema.safeParse(queryParams)
     console.log(result);  //TODO clear after check

     if(!result.success){
        const userNameError=result.error.format().username?._errors||[]
        return Response.json({
            success:false,
            message:userNameError?.length>0
            ?userNameError.join(',')
            :'invalid query parameters'
        },
    {
        status:400
    })
     }
    //*Result data printed
     const{username}=result.data

    const existingVerifiedUser= await UserModel.findOne({username,isVerified:true})

    if(existingVerifiedUser){

          return Response.json({
            success: false,
            message: "sorry sir username has already been taken", error
        },
            {
                status: 400
            }

        )

    }
    
          return Response.json({
            success: true,
            message: "username is unique"
        }, { status: 200 })

    } catch (error) {
        console.log("Error checking verifycode", error)
        return Response.json({
            success: false,
            message: "Error checking verification", error
        },
            {
                status: 500
            }

        )


    }
}