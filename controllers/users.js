const User = require("../models/user.js");

module.exports.signUp = (req, res)=>{
    res.render("user/signup.ejs");
};

module.exports.listingAfterSignup = async (req, res)=>{
   try{
        let {username, email, password} = req.body;
        let newUser = new User({username, email});
        let registerUser = await User.register(newUser, password);
        req.login(registerUser, (err)=>{
            if(!registerUser){
                return next(err);
            }
            req.flash("success", "User Registered!");
            res.redirect("/listings");
        });
   } catch (err){
    req.flash("error", err.message);
    res.redirect("/signup");
   }
};

module.exports.login = (req, res) =>{
    res.render("user/login.ejs");
};

module.exports.redirectUrlAfterLogin = async (req, res)=>{
    req.flash("success", "Welcome to Right Move");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "You logged Out!");
        res.redirect("/listings");
    });
};