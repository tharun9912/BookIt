import mongoose from "mongoose"

const experienceSchema = mongoose.Schema({
     image : { type:String,required:true},
     destination: {type:String,required:true},
     city: {type:String,required:true},
     description:{type:String,required:true},
     price: {type:Number,required:true}
})

const experiencesModel = mongoose.model("experiencesModel",experienceSchema)

export default experiencesModel