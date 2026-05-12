const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const Contact = require("./models/Contact");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_URI)

.then(() => {
    console.log("MongoDB Connected");
})

.catch((error) => {
    console.log(error);
});

app.post("/submit", async (req, res) => {

    try {

        const newContact = new Contact(req.body);

        await newContact.save();

        res.json({
            message: "Message Saved Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error Saving Message"
        });

    }

});

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server Running On Port ${PORT}`);

});