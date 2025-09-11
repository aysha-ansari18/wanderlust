const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMAte= require("ejs-mate");
const ExpressError= require("./utils/ExpressError.js");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");

// const listings = require("./routes/listing.js");
// const reviews = require("./routes/review.js")


main().then(() => {
    console.log('Connected to DB!') 
}).catch((err) => {
    throw err;
})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
}
 app.set("view engine","ejs");
 app.set("views",path.join(__dirname,"views"));
 app.use(express.urlencoded({extended:true}));
 app.use(methodOverride("_method"));
 app.engine("ejs",ejsMAte);
 app.use(express.static(path.join(__dirname,"/public")));

 const sessionOptions ={
  secret: "mysupersecreat",
  resave:false,
  saveUninitialized :true
 };

 app.get("/", (req,res) => {
  res.send("hi, i m route");
});

 app.use(session(sessionOptions));
 app.use(flash());

 



app.use((req,res,next)=>{
 res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
 next();
});

app.use((req, res, next) => {
  if (req.body?.listing?.image?.url === "") {
    req.body.listing.image.url = undefined;
  }
  next();
});


app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);
 


app.use((req, res) => {
  res.status(404).render("error.ejs", { message: "Page Not Found" });
});

 app.use((err,req,res,next)=>{
let {statusCode=500, message="something went wrong"} = err;
// res.status(statusCode).send(message);
res.status(statusCode).render("error.ejs", {message});
 });

app.listen(8080, () => {
    console.log("listening to the port :8080");
});