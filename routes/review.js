const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview, isLoggedIn, isAuthor} = require("../middleware.js");
const listingController = require("../controllers/reviews.js");

//Reviews
//Post Route
router.post("/", isLoggedIn, validateReview, wrapAsync(listingController.createReview));

//Delete Review Route
router.delete("/:reviewId",isLoggedIn, isAuthor, wrapAsync(listingController.destroyReview));

module.exports = router;