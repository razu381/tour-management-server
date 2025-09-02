import {Server} from "http";
import mongoose from "mongoose";
import app from "./app.js";
import { envVars } from "./app/config/env.js";

let server: Server;

console.log(envVars)



const startServer = async () => {
    try{
        await mongoose.connect(`mongodb+srv://${envVars.USER}:${envVars.PASS}@cluster0.pctznu3.mongodb.net/tour-mangement-server?retryWrites=true&w=majority&appName=Cluster0`)

        console.log("Connected to DB")

        server = app.listen(3000, () => {
            console.log(`Server is listening on port ${envVars.PORT}`)
        })

    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}



startServer()

process.on("SIGTERM", () => {
    console.log("SIGTERM detected.. server shutting downn.. ")
    
    if(server){
        server.close(() => {
            process.exit(1)
        })
        
    }else{
        process.exit(1)
    }
})

process.on("unhandledRejection", (err) => {
    console.log("Unhandled Rejection detected.. server shutting downn.. ",err)
    
    if(server){
        server.close(() => {
            process.exit(1)
        })
        
    }else{
        process.exit(1)
    }
})


process.on("uncaughtException", (err) => {
    console.log("Uncaught Exception detected.. server shutting downn.. ",err)
    
    if(server){
        server.close(() => {
            process.exit(1)
        })
        
    }else{
        process.exit(1)
    }
})


