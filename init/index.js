const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing");

main().then(() => {
    console.log('Connected to DB!')
}).catch((err) => {
    throw err;
})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
}

const initDb =async ()=>{
    await Listing.deleteMany({});
     initData.data = initData.data.map((obj)=>({...obj, owner:'68c40e755f5b5e35e995c070'}))
    await Listing.insertMany(initData.data)
    console.log("data was initialised");

}

initDb();