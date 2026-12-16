const mongoose = require("mongoose");
main()
    .then(()=>{
        console.log("connection succesful");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength: 30,
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:[1,"Price is too low for Amazon"],
    },
    discount:{
        type:Number,
        default:0,
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"],
    }
})

const Book = mongoose.model("Book",bookSchema);

// let book1 = new Book({
//     title:"Magic",
//     price: 250,
//     category:"fiction",
// });
// book1.save().then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })

//Validation in updation & Custom errors
Book.findByIdAndUpdate("6b22cc4349b81b9d298cafdc",{price:-500},{runValidators:true})
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err.errors.price.properties.message);
})

