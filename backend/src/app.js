const express=require("express")
const cookieParser=require("cookie-parser")
const cors=require("cors")
const path=require("path")
const fs=require("fs")

const authRoutes=require("./routes/auth.routes")
const taskRoutes=require("./routes/task.routes")

const app=express()
const authRequestStore=new Map()

function authRateLimit(req,res,next){
    if(req.path!=="/auth/login" && req.path!=="/auth/register"){
        return next()
    }

    const ip=req.ip || req.socket.remoteAddress || "unknown"
    const key=`${ip}:${req.path}`
    const now=Date.now()
    const oldData=authRequestStore.get(key)

    if(!oldData || now-oldData.time>15*60*1000){
        authRequestStore.set(key,{
            count:1,
            time:now
        })
        return next()
    }

    if(oldData.count>=20){
        return res.status(429).json({
            success:false,
            message:"Too many requests. Try again later"
        })
    }

    oldData.count+=1
    authRequestStore.set(key,oldData)
    next()
}

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials:true
}))

app.use("/postman",express.static(path.join(__dirname,"..","postman")))

app.get("/health",(req,res)=>{
    res.json({
        success:true,
        message:"server is running"
    })
})

app.use("/api/v1",authRateLimit,authRoutes)
app.use("/api",authRateLimit,authRoutes)
app.use("/api/v1/tasks",taskRoutes)
app.use("/api/tasks",taskRoutes)

const frontendDistPath=path.join(__dirname,"..","..","frontend","dist")

if(fs.existsSync(frontendDistPath)){
    app.use(express.static(frontendDistPath))

    app.get(/^(?!\/api|\/health|\/postman).*/, (req,res)=>{
        res.sendFile(path.join(frontendDistPath,"index.html"))
    })
}

app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Route not found"
    })
})

module.exports=app
