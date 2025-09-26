//Importing all the required packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt")
require("dotenv").config();
const UserModel = require("./models/UserModel");

//Initializing express app
const app = express();

//All middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

//Database connection using mongoose
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connection to MONGO Successful!!"))
  .catch((err) => console.log("Error: ", err));

//Checking if .env works
// console.log(process.env)

//Checking if nanoid works
// const id = nanoid()
// console.log("Newly generated id: ",id)

//Testing route
app.get("/test", (req, res) => {
  res.send(`<h1>Hello World</h1>`);
});

//Signup POST Route
app.post("/user-signup", async (req, res) => {
  // console.log(req.body);
  try {
    //Destructuring to get password
    const { name, email, password } = req.body;
    //Generating a salt
    const salt = await bcrypt.genSalt(10)
    //Hashing the password
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword 
    });
    
    await newUser.save();
  } catch (err) {
    res.json({ message: "Database Error!!" });
  }
  res.json({ message: "Successful Login" });
});

//Login POST Route

//Listening to PORT
app.listen(process.env.PORT, (err) => {
  if (err) console.log("Error Listening to the Port Number: ", err);
  else console.log("Listening on Port: ", process.env.PORT);
});
