import { PrismaClient } from './generated/prisma'

const prisma = new PrismaClient()



//first function is to create the users
type userparams ={
    name:string,
    username:string,
    password:string
}
async function createusers(a:userparams){
    await prisma.user.create({
        data:{
            name:a.name,
            username:a.username,
            password:a.password
        },select:{
            username : true
        }
    })
}


//second function is to create the course
type courseparams = {
    title :string,
    description : string
}

async function createcourse(a:courseparams,userid:number){
const cc =    await prisma.course.create({
    data:{
        title:a.title,
        description:a.description,
        b: {connect : {
            id:userid
        }}
    }
   })

   console.log(cc)
}

/// third function is to create the user and the course

// async function createuserwithcourse (name:string,username:string,password:string , title:string , description:string){
//     await prisma.user.create({
//            data:{
//             name:name,
//             username:username,
//             password:password,
//             a: {
//                 create : [
//                     {title : title , description:description}
//                 ]
//             }
//            },
//            include : {
//             a:true
//            }
//     })
// }


//fourth function is to get all the users with there courses

// async function getallcourses(){
//     await prisma.user.findMany({
//         include : {
//             a : true
//         }
//     })
// }

//sixth function is to get all the courses with there users

// async function getallusers(){
// const a =     await prisma.course.findMany({
//         include:{
//             b:true
//         }
//     })

//     return a;
// }

//seventh function is to get the courses by there id

// async function getcoursebyid(id:number){
//     await prisma.course.findUnique({
//         where:{
//             id:id
//         }
//     })
// }


//8th function is to get the user by id

// async function finduserwithid(id:number){
//     await prisma.user.findUnique({
//         where:{
//            id
//         }
        
//     })
// }


//9th function is to update the users password
// type updateparams = {
//     password  : string
// }
// async function updatepass(username : string , a:updateparams){
//    await prisma.user.update({
//     where:{
//         username:username
//     },
//     data:{
//         password:a.password
//     }
//    })
// }

// 1oth function is to  delete the data from the usertable

// async function deleteallusertable(){
//     await prisma.user.deleteMany();
// }


//11th function is to delete the course by there id 

async function deletecourse(id:number){
    await prisma.course.delete({
        where:{id:id}
    })
}

