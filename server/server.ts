import mongoose, { ConnectOptions } from 'mongoose'
import app from './app'
import { createSuperAdmin,createDefaultSettings, createAllGrades } from './utils/setup'

const DB = process.env.DB_URL

const connectDB = async (): Promise<void> => {
  try {
    const options: ConnectOptions = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    } as ConnectOptions

    await mongoose.connect(DB, options)
    console.log('✅ Connected to MongoDB')

    await createSuperAdmin() 
    await createDefaultSettings()
    await createAllGrades()
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error)
  }
}




connectDB()

const port = process.env.PORT || 8000
app.listen(port, () => {
  console.log(`🚀 App running on port ${port}...`)
})
