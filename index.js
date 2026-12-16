const mongoose = require("mongoose");
main()
    .then(()=>{
        console.log("connection succesful");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
})

//Creating model (collection)
const User = mongoose.model("User",userSchema);

//----------CRUD OPERATIONS--------------

//1. Inserting documents to collection

// const user2 = new User({
//     name:"Eve",
//     email:"eve@yahoo.in",
//     age:38,
// });
// user2.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// User.insertMany([
//     {name:"Tony",email:"tony@gmail.com",age:50},
//     {name:"Peter",email:"peter@gmail.com",age:38},
//     {name:"Bruce",email:"bruce@gmail.com",age:47},
// ]).then((res)=>{
//     console.log(res);
// })

//----------------------------------------------

//2. Using Model.find()...return a query object(thennable)

// User.find({age:{$gt:47}})
//     .then((res)=>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     })

// User.findOne({age:{$lt:47}})
//     .then((res)=>{
//         console.log(res.name);
//     })
//     .catch((err)=>{
//         console.log(err);
//     })

//------------------------------------------

//3. Update(one & many)

// User.updateOne({name:"Bruce"},{age:49}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })

// User.updateMany({age:{$gt:48}},{age:55}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })

// User.findOneAndUpdate({name:"Bruce"},{age:35},{new:true}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })

//--------------------------------------------------

//4. Delete(one & many)

// User.deleteOne({name:"Bruce"}).then((res)=>{
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });

// User.findByIdAndDelete("6b22ba490124f14d0efbb741").then((res)=>{
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// })
