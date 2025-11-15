import mongoose from "mongoose";

const connecDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB Connected To DataBase.............................................')
    }catch(error){
        console.log(error)
    }
}
export default connecDB