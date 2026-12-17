const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main().then(()=>{console.log("connection sucessful");})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

Chat.insertMany([
    {
        from:"prachi",
        to:"mahek",
        msg: "lets meet",
        created_at: new Date()
    },
    {
        from:"janhvi",
        to:"arya",
        msg: "are u coming",
        created_at: new Date()
    },
    {
        from:"mugdha",
        to:"prachi",
        msg: "i can't come",
        created_at: new Date()
    },
    {
        from:"prachi",
        to:"nirmiti",
        msg: "you need to come",
        created_at: new Date()
    },
    {
        from:"purvaja",
        to:"mahek",
        msg: "I'm busy",
        created_at: new Date()
    },
]);