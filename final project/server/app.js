const dotenv = require('dotenv');
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

dotenv.config({ path: './config.env' });

// ================= DATABASE =================
require('./db/conn');

// ================= MODELS =================
const Users = require('./models/userSchema');
const Message = require('./models/msgSchema');

const port = process.env.PORT || 3001;

// ================= MIDDLEWARE =================
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


// ================= HOME =================
app.get('/', (req, res) => {
    res.send("Server Running");
});


// ================= CONTACT MESSAGE =================
app.post('/message', async (req, res) => {

    try {

        const { firstname, lastname, email, message } = req.body;

        if (!firstname || !lastname || !email || !message) {
            return res.status(400).json({ error: "Please Fill All Fields" });
        }

        const newMessage = new Message({
            firstname,
            lastname,
            email,
            message
        });

        await newMessage.save();

        res.status(200).json({ message: "Message Sent Successfully" });

    } catch (error) {

        console.log(error);
        res.status(500).json({ error: "Server Error" });

    }

});


// ================= REGISTER =================
app.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(422).json({ error: "Please fill all fields" });
    }

    try {

        const userExist = await Users.findOne({ email });

        if (userExist) {
            return res.status(422).json({ error: "Email already exists" });
        }

        const user = new Users({ username, email, password });

        await user.save();

        res.status(201).json({ message: "Registered Successfully" });

    } catch (error) {

        console.log(error);
        res.status(500).json({ error: "Server Error" });

    }

});


// ================= LOGIN =================
app.post('/login', async (req, res) => {

    try {

        const bcryptjs = require('bcryptjs');

        const { email, password } = req.body;

        const userLogin = await Users.findOne({ email });

        if (!userLogin) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        const isMatch = await bcryptjs.compare(password, userLogin.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        // JWT Token Generate
        const token = await userLogin.generateAuthToken();

        // Cookie Save
        res.cookie("jwt", token, {
            expires: new Date(Date.now() + 25892000000),
            httpOnly: true
        });

        res.status(200).json({ message: "Login Successful" });

    } catch (error) {

        console.log(error);
        res.status(500).json({ error: "Server Error" });

    }

});


// ================= LOGOUT =================
app.get('/logout', (req, res) => {

    res.clearCookie("jwt");

    res.status(200).send("Logout Successfully");

});


// ================= SERVER =================
app.listen(port, () => {
    console.log("Server Running On Port", port);
});

const authenticate = require("./middleware/authenticate");

app.get("/about", authenticate, (req,res)=>{
res.status(200).send("Authorized User");
});