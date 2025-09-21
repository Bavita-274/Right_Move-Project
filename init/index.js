const mongoose = require("mongoose");
const Listing = require("../models/listing.js"); 
const initData = require("./data.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/rightmove";

main().then((result)=>{
    console.log("connection successfull");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}

async function initDB() {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj, owner: "68cc40cd453bf34a383b684f"}));
    await Listing.insertMany(initData.data);
    console.log("Data saved Successfully");
}

initDB();