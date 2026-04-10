import mongoose from 'mongoose'


export const connectdb = async () =>{
    try {
        await mongoose.connect("mongodb+srv://jatinjangra231:HR27D9400@cluster0.mm75mzj.mongodb.net/?appName=Cluster0")
        console.log('Connected to MongoDB')
    } catch (error) {
        console.error('Error connecting to MongoDB:', error)    
    }
}