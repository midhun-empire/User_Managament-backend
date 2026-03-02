import 'dotenv/config'
import express from 'express'
import morgan from "morgan";
import cors from 'cors'
import { connectPostgres } from './config/postgres'
import { connectMongoDB }  from './config/mongodb'
import router from './routes/routes'
import { notFoundHandler, errorHandler } from './middlewares/error.middleware'

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"));

app.use('/api', router)


app.use(notFoundHandler)
app.use(errorHandler)

const start = async () => {
  await connectPostgres()
  await connectMongoDB()
  
  app.listen(process.env.PORT || 5000, () =>
    console.log(`🚀 Running → http://localhost:${process.env.PORT || 5000}/api`)
  )
}

start()