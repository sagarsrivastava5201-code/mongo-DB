const mongoose=require("mongoose");

async function main(){
 await mongoose.connect("mongodb://127.0.0.1:27017/amazon")
}

main().then(()=>{
    console.log ("successfully connected")
}).catch ((err)=>{
    console.log ("create some error", err)
})

// set schema 

const bookSchema = new mongoose.Schema({
    tittle: {
        type: String,
        required: true,
        maxlenght: 20,
    },
    author:{
        type:String,

    },
    price: {
        type :Number,
    },
    discount: {
        type :String,
        default : 0,

    },
   gender:{
        type : String,
        enum: ["male", "female"],
    }
})

// create collections 

const Book = mongoose.model ("Book", bookSchema )

//  inserdata
 
let books1= new Book({
  tittle: "maths 12th",
  author: "rd mishra",
  price : 2000,
  gender: "male"
  
});
books1.save().then ((res)=>{
    console.log (res)
})
.catch((err)=>{
    console.log (err)
})