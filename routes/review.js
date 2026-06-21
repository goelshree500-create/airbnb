const express=require("express");
const router=express.Router({mergeParams:true});
const {reviewSchema}=require("../schema.js");
const Review=require("../models/review.js");
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {ValidateReview, isLoggedIn, isreviewAuthor}=require("../middleware.js")

const reviewController=require("../controllers/review.js");

//post review
router.post("/",isLoggedIn,ValidateReview,wrapAsync(reviewController.postReview));

//delete review
router.delete("/:reviewId",isLoggedIn,isreviewAuthor,wrapAsync(reviewController.destroyReview))

module.exports=router;