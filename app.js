const express=require('express');
const path=require('path');
const app=express();


// serves  static file from public folder
app.use(express.static(path.join(__dirname,'public')));


app.get('/',(req,res)=>{
 res.sendFile(path.join(__dirname,'public','index.html'))

 })


app.get('/about',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','about.html'))
})

app.get('/contact',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','contact-me.html'))
})

app.use((req,res)=>{
    res.status(404).sendFile(path.join(__dirname,'public','404.html'))
})




app.listen(3000);