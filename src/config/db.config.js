let mongoose = require('mongoose');
async function connection (){
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Database connection failed", error);
    }       
}
module.exports=connection;