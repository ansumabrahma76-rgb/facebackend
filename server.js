const express = require("express");
const cors = require("cors");
const multer = require("multer");
const FormData = require("form-data");
const fetch = require("node-fetch");

const app = express();
app.use(cors());

const upload = multer();

const API_KEY = "YOUR_FACE++_KEY";
const API_SECRET = "YOUR_FACE++_SECRET";

app.post("/compare", upload.single("photo"), async (req, res) => {
    try {
        const form = new FormData();
        form.append("api_key", API_KEY);
        form.append("api_secret", API_SECRET);
        form.append("image_file", req.file.buffer, "user.jpg");

        const response = await fetch(
            "https://api-us.faceplusplus.com/facepp/v3/detect",
            {
                method: "POST",
                body: form
            }
        );

        const data = await response.json();
        res.json(data);

    } catch (error) {
        res.json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log("Backend server running on port 3000");
});
