require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const billRoute = require("./routes/billRoute");
const studentRoute = require("./routes/studentRoute");


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});

app.use("/api/bill", billRoute);
app.use("/api/student", studentRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});