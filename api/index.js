const connectDB=require("../backend/src/db/db")
const app=require("../backend/src/app")

connectDB()

module.exports=app
