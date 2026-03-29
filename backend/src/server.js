const path=require("path")
require("dotenv").config({ path:path.join(__dirname,"..",".env") })

const app=require("./app")
const connectDB=require("./db/db")

connectDB()

const PORT=process.env.PORT || 4000

app.listen(PORT,()=>{
    console.log(`Connected to server ${PORT}`)
})
