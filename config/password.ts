import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { HydratedDocument } from "mongoose";
import { userModel } from "../src/models/user.model";
import { IUser, Roles } from "../src/types/types";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: "/api/auth/google/callback",
    },
async (accessToken, refreshToken, profile, done) => {
  try {
    // safely extract from profile
    const email = profile.emails?.[0]?.value ?? "";
    const avatar = profile.photos?.[0]?.value ?? "";
    const userName = profile.displayName ?? "Google User";

    if (!email) {
      // Google didn't return an email — can't proceed
      return done(new Error("No email returned from Google"), false);
    }

    // check if google user already exists
    let user = await userModel.findOne({ googleId: profile.id });
    if (user) {
      return done(null, user as unknown as Express.User);
    }

    // check if same email already registered normally
    const existingEmail = await userModel.findOne({ email });
    if (existingEmail) {
      existingEmail.googleId = profile.id;
      existingEmail.isGoogleUser = true;
      existingEmail.avatar = avatar;
      await existingEmail.save();
      return done(null, existingEmail as unknown as Express.User);
    }

    // brand new user
    const newUser = await userModel.create({
      googleId: profile.id,
      userName,
      email,
      avatar,
      isGoogleUser: true,
      role: Roles.User
    });

    done(null, newUser as unknown as Express.User);
  } catch (err) {
    done(err as Error, false);
  }
}
  )
);

passport.serializeUser((user: Express.User, done) => {
  done(null, (user as any)._id.toString());
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await userModel.findById(id);
    done(null, user as Express.User);
  } catch (err) {
    done(err, false);
  }
});

export default passport;