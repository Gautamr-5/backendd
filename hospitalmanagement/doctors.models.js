import mongoose from "mongoose"
const hospitalSchema=new mongoose.Schema({
     name:{
        type:String,
        required:true
     },
     addressline1:{
        type:String,
        required:true
     },
     pincode:{
        type:String,
        required:true
     },
     specializedIn:{
        type:String,
        
     }
})
const DoctorSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    salary:{
        type:String,
        required:true
    },
    qualification:{
        type:String,
        required:true
    },
    experienceInYears:{
        type:Number,
        default:0
    },
    worksInHospitals:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hospital" 
    }
},{timestamps:true})

export const Doctor= mongoose.model("Doctor",DoctorSchema)