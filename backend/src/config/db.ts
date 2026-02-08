import colors from 'colors';
import mongoose from "mongoose";

export const connectionDB = async () => {
      try {
            const url = process.env.MONGO_DB_ATLAS;
            const { connection } = await mongoose.connect(url!) // confia en mi, se que hay algo ahi dentro
            const url_mongoose = `${connection.host} - ${connection.port}`
            console.log(`Conectado a ${url_mongoose}`)
      } catch (error: any){
            console.log(colors.red.bold(error))
            process.exit(1)
            
      }
}