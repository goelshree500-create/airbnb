const Listing=require("../models/listing");
module.exports.index=async (req,res,next)=>{
    let allListings= await Listing.find();
    res.render("index.ejs",{allListings});
};
module.exports.newListing=(req,res)=>{
    
    res.render("new.ejs");
};
module.exports.createListing=async(req,res,next)=>{
        let url=req.file.path;
        let filename=req.file.filename;
        const newListing = new Listing(req.body.listing);
        newListing.owner=req.user._id;
        newListing.image={url,filename}
        await newListing.save();
        req.flash("success","New Listing Added")
        res.redirect("/listings");    
    
}
module.exports.showListing=async (req,res,next)=>{
    let {id}=req.params;
    let listings=await Listing.findById(id).populate({path:"review",populate:{
        path:"author"
    }}).populate("owner");
    if(!listings){
        req.flash("error","Listing does not exist");
        return res.redirect("/listings")
    }
    res.render("show.ejs",{listings});
};
module.exports.editListing=async(req,res,next)=>{
    let {id}=req.params;
    let listings= await Listing.findById(id);
    if(!listings){
        req.flash("error","Listing does not exist");
        return res.redirect("/listings")
    }
    let originalImageUrl=listings.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_200")
    res.render("edit.ejs",{listings,originalImageUrl});
};
module.exports.updateListing=async(req,res,next)=>{
    
    let {id}=req.params;
    let updatedListing=await Listing.findByIdAndUpdate(id,req.body.listing,{runValidators:true,new:true});
    if(typeof req.file !=="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        updatedListing.image={url,filename};
        await updatedListing.save();
    }
    req.flash("success"," Listing Updated")
    res.redirect(`/listings/${id}`);
}
module.exports.destroyListing=async(req,res,next)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    req.flash("success"," Listing Deleted")
    console.log(deletedListing);
    res.redirect("/listings");

};