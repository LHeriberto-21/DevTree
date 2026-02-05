import { CorsOptions } from "cors";
import dotenv from 'dotenv';
dotenv.config()

export const corsConfig: CorsOptions = {
    origin: function(origin, callback){
        const withList = [process.env.FRONTEND_URL]
        
        if(process.argv[2] === '--api'){
            withList.push(undefined)
        } // ventor de argumentos

        if(withList.includes(origin)){
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
} 