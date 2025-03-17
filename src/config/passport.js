// config/passport.js
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../model/usermodel');
const { findByEmail } = require('../model/usermodel')

module.exports = (passport) => {
    passport.use(
        new GoogleStrategy(
          {
            clientID: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
            callbackURL: "/auth/google/callback",
            scope: ["profile", "email"],
          },
          async (accessToken, refreshToken, profile, done) => {
            try {
              console.log("Profile value:", profile);
              // Use the email from the profile to find an existing user
              const email = profile.emails && profile.emails[0] ? profile.emails[0].value : "";
              let user = await User.findOne({ email });
      
              if (user) {
                // If the user exists but hasn't been linked to Google, update the record
                if (user.authProvider !== "google" || !user.providerId) {
                  console.log('Updating existing user with google oauth details')
                  user.authProvider = "google";
                  user.providerId = profile.id;
                  user.image = profile.photos && profile.photos[0] ? profile.photos[0].value : user.image;
                  await user.save();
                  console.log('User updated')
                }
                console.log('User login successful')
                return done(null, user);
              }
      
              // If no user exists, create a new user record
              user = new User({
                name: profile.displayName,
                email,
                authProvider: "google",
                providerId: profile.id,
                image: profile.photos && profile.photos[0] ? profile.photos[0].value : "",
              });
              await user.save();
              console.log(`New User added successfully ${user}`)
              return done(null, user);
            } catch (err) {
              console.log(`Error in passport callback: ${err.message}`);
              return done(err, null);
            }
          }
        )
      );
    
    passport.serializeUser((user, done) => {
        done(null, user);
    });

    passport.deserializeUser((user, done) => {
        done(null, user);
    });
};
