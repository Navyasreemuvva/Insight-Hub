const express=require('express')
const mongoose=require('mongoose')

const url='mongodb://localhost:27017'
const app=express()
mongoose.connect(url,{dbName:"Insight-Hub"}).then(()=>{
console.log("database is connected......")
}).catch((err)=>{
console.log("database is not conncted......"+err)
})
const userSchema=new mongoose.Schema({ 
name:String,
username:String,
password:Number 
})
const user=new mongoose.model('class',userSchema)
app.use(express.urlencoded({extended:true}))
app.get('/',(req,res)=>{
res.sendFile(__dirname+'/main.html')
console.log("retive the successfully......")
})
app.post('/submit',async (req,res)=>{
const {name,usename,password}=req.body
try{
const newUser=new user({name,username,password,})
await newUser.save()
res.send("data is submitted...........")
}
catch(err){
res.send("data is not sended.........")
}
})
app.get('/all',async (req,res)=>{
try{
const allData=await user.find()
res.json(allData)
//res.send("data is fecthed........")
}
catch(err){
res.send("error while fetching the data....."+err)
}
})
app.listen(4000,()=>{
console.log("server is running on port number http://127.0.0.1:4000")
})
