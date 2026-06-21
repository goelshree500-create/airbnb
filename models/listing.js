const mongoose=require("mongoose");
const { Schema } = mongoose;
const Review=require("./review.js");
const listingSchema=new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    price:Number,
    location:String,
    country:String,
    image:{
        url:String,
        filename:String, 
        
    },
    review:[
        {
            type: Schema.Types.ObjectId,
            ref:"Review"
        }
        
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    category:{
        type:String,
        enum:['Trending','Rooms','Iconic Cities','Mountains','Beach','Arctic','Castles','Amazing Pools','Camping','Farms','Museums']
    }

});
listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.review}})
    }
    
})
const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;