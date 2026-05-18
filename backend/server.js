const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/ems")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String,
});

const Employee = mongoose.model("Employee", {
  name: String,
  empId: String,
  email: String,
  phone: String,
  department: String,
  designation: String,
  salary: Number,
  joiningDate: String,
});

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash,
    });

    res.json({ msg: "Registered Successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error registering user" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ msg: "Wrong password" });
    }

    const token = jwt.sign({ id: user._id }, "secret", {
      expiresIn: "1d",
    });

    res.json({ token, msg: "Login successful" });

  } catch (err) {
    res.status(500).json({ msg: "Login error" });
  }
});

app.get("/api/employees", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});

app.post("/api/employees", async (req, res) => {
  const emp = await Employee.create(req.body);
  res.json(emp);
});

app.put("/api/employees/:id", async (req, res) => {
  const emp = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(emp);
});

app.delete("/api/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));