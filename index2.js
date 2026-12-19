//MONGO with express
const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError.ejs");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended: true}))
app.use(methodOverride("_method"));

main().then(()=>{console.log("connection sucessful");})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

//Index Route
app.get("/chats",asyncWrap( async (req,res)=>{
        let chats = await Chat.find();
        //console.log(chats);
        res.render("index.ejs",{chats});
}));

//New route
app.get("/chats/new",(req,res)=>{
    //throw new ExpressError(404,"Page not found");
    res.render("new.ejs")
})

//Create route
app.post("/chats", asyncWrap(async (req,res,next)=>{
        let{from,to,msg}=req.body;
        let newChat = new Chat({
            from: from,
            to: to,
            msg:msg,
            created_at: new Date()
        })
        await newChat.save()
        console.log("chat was saved");
        res.redirect("/chats");
}));

function asyncWrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch(err=>next(err));
    }
}

//NEW - Show route
app.get("/chats/:id", asyncWrap(async (req,res,next)=>{
        let {id} = req.params;
        let chat = await Chat.findById(id);
        if(!chat){
            return next( new ExpressError(404,"Chat not found"));
        }
        res.render("edit.ejs",{chat});
}));

//Edit route
app.get("/chats/:id/edit",asyncWrap(async (req,res,next)=>{
        let {id} = req.params;
        let chat = await Chat.findById(id);
        if (!chat) {
            return next(new ExpressError(404, "Chat not found"));
        }
        res.render("edit.ejs",{chat});
}));

//Update route
app.put("/chats/:id", asyncWrap(async (req,res)=>{
        let {id} = req.params;
        let {msg:newMsg} = req.body;
        let updatedChat = await Chat.findByIdAndUpdate(id,
            {msg:newMsg},
            {runValidators:true, new:true}
        );
        res.redirect("/chats");
}));

//Destroy Route
app.delete("/chats/:id", asyncWrap(async (req,res)=>{
        let {id} = req.params;
        let deletedChat = await Chat.findByIdAndDelete(id);
        console.log(deletedChat);
        res.redirect("/chats");
}));

app.get("/",(req,res)=>{
    res.send("root is working");
});

app.use((err,req,res,next)=>{
    console.log(err.name);
    next(err);
})

// Error handling middleware
app.use((err, req, res, next) => {
    console.log("ERROR MIDDLEWARE EXECUTED!");
    console.log(err);
    let { status = 500, message = "Something went wrong" } = err;
    res.status(status).send(message);
});

app.listen(8080,()=>{
    console.log("server is listening on port 8080");
})