const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,ValidateListing}=require("../middleware.js")
const listingController=require("../controllers/listing.js");
const multer=require("multer");
const {storage}=require("../cloudConfig.js")
const upload=multer({storage});



router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"),
    ValidateListing,
    wrapAsync (listingController.createListing)
);

//new route
router.get("/new",isLoggedIn,listingController.newListing);
router.get("/search",async(req,res)=>{
    let {country}=req.query;
    let listings=await Listing.find({
        country:country
    });
    res.render("index",{
        allListings:listings
    });
});

router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),ValidateListing,
    wrapAsync(listingController.updateListing)
)
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing)
);
 


//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.editListing));

router.get("/filter/:category",async(req,res)=>{
    let { category } = req.params;
let categories = await Listing.distinct("category");
console.log(categories);
console.log("Category:", category);

let listings = await Listing.find({ category });

console.log("Listings found:", listings.length);
console.log(listings);

res.render("index.ejs", { allListings: listings });
})

module.exports=router;