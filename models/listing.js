const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const User = require("./user.js");
const { reviewSchema } = require("../schema.js");

const listingSchema = new Schema({
    title:{
        type: String,
        required: true
    },
    description:{
        type: String,
    },
    image:{ 
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://plus.unsplash.com/premium_photo-1757322537430-ca9306b803f2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            set: (v) => v === "" ? "https://plus.unsplash.com/premium_photo-1757322537430-ca9306b803f2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v
        },
    },
    price: {
        type: Number
    },
    location:{
        type: String
    },
    country :{
        type: String
    },
    reviews:[{
        type: Schema.Types.ObjectId,
        ref: "Review"
    }],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    // geometry:{
    //     type: {
    //     type: String, // Don't do `{ location: { type: String } }`
    //     enum: ['Point'], // 'location.type' must be 'Point'
    //     required: true
    //     },
    //     coordinates: {
    //     type: [Number],
    //     required: true
    //     }
    // }
});

listingSchema.post("findOneAndDelete", async(data)=>{
    if(data){
        await Review.deleteMany({_id: {$in: data.reviews}});
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;