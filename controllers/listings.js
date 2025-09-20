const Listing = require("../models/listing.js");

module.exports.index =async(req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings});
};

module.exports.renderNewForm =(req,res)=>{
   res.render("listings/new.ejs")
 };

 module.exports.showListing =async(req,res)=>{
    let {id} = req.params;
  const listing =await Listing.findById(id)
  .populate({
    path : "reviews",
    populate : {
      path:"author",
    }})
    .populate("owner");
  
  if(!listing){
    req.flash("error","Listing you requested for doesn't exist!");
   return res.redirect("/listings");
  }
  res.render("listings/show.ejs",{listing});
 };

//  module.exports.creatingListing = async (req,res,next)=>{
//     let url=req.file.path;
//     let filename = req.file.filename;
//     const newListing = new Listing(req.body.listing);
//     newListing.owner = req.user._id;
//     newListing.image = {url,filename};
//    await newListing.save();
//    newListing.image = {url,filename}
//  req.flash("success"," New listing created!");
//     res.redirect("/listings");
//   };

module.exports.creatingListing = async (req,res,next)=>{
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;

  if (req.file) {
    // ✅ Only set image if a file was uploaded
    newListing.image = { 
      url: req.file.path, 
      filename: req.file.filename 
    };
  }
  // ✅ If no file was uploaded, your Mongoose schema will use default image

  await newListing.save();
  req.flash("success","New listing created!");
  res.redirect("/listings");
};




  module.exports.editListing =async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
      if(!listing){
      req.flash("error","Listing you requested for doesn't exist!");
     return res.redirect("/listings");
    };
    res.render("listings/edit.ejs", { listing });
  };

  module.exports.updateListing =async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if( req.file){
     let url= req.file.path;
     let filename = req.file.filename;
     listing.image={url,filename};
     await listing.save();
    };
    req.flash("success"," Listing Updated!");
    res.redirect(`/listings/${id}`);
   };

   module.exports.deleteListing =async(req,res)=>{
let {id} = req.params;
   let deletedListing= await Listing.findByIdAndDelete(id);
   console.log(deletedListing);
  req.flash("success"," Listing Deleted!");
   res.redirect("/listings")
 };

