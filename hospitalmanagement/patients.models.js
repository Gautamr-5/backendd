import mongoose from "mongoose"

const PatientSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    diagonoseWith:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true,
    }
    ,age:{
        type:String,
        required:true
    },
    bloodGroup:{
        type:String,
        required:true,
        enum:['O','A','O+','O-','B','B-','A+','A-']
    },
    gender:{
        type:String,
        enum:["M","F","O"],
        required:true
    },
    admittedIn:{
         type:mongoose.Schema.Types.ObjectId,
         ref:"Hospital"
    }
},{timestamps:true})

export const Patient= mongoose.model("Patient",PatientSchema)