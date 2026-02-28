const mongoose=require('mongoose');

const connectDB=async ()=>{
  try{
    const conn=await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // Optional: Check connection status for debugging
    mongoose.connection.on('error',err=>{
      console.error('❌ MongoDB connection error:', err);
    })
  }
  catch(error){
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);

  }
};  