const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cors = require("cors");
const app = express();
const router = express.Router();

const MONGO_URL = "mongodb://localhost:27017/kongu";
const JWT_SECRET = "mysecretkey";

app.use(express.json());
app.use(cors());


app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

const personSchema = new mongoose.Schema({
  Roll_no: { type: String, required: true, unique: true },
  name: String,
  password: String,
  tamil:Number,
  english:Number,
  maths:Number,
  science:Number,
  social:Number
});

const Person = mongoose.model("Person", personSchema);


const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "Token missing" });

  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

app.post("/register", async (req, res) => {
  try {
    const { Roll_no, name, password, tamil, english, maths, science, social } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const person = new Person({
        Roll_no,
        name,
        password: hashedPassword,
        tamil,
        english,
        maths,
        science,
        social
    });
    await person.save();
    res.status(201).json({
      message: "Registered successfully",
      person
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  const { Roll_no, password } = req.body;

  const user = await Person.findOne({ Roll_no });
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign({ Roll_no }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});



app.get("/verify-token", authMiddleware, (req, res) => {
  res.json({ message: "Token valid", user: req.user });
});

router.get("/", authMiddleware, async (req, res) => {
  const persons = await Person.find();
  res.json(persons);
});

router.get("/:rollno", authMiddleware, async (req, res) => {
  const person = await Person.findOne({ Roll_no: req.params.rollno });
  if (!person)
    return res.status(404).json({ message: "Not found" });

  res.json(person);
});

router.put("/:rollno", authMiddleware, async (req, res) => {
  const person = await Person.findOneAndUpdate(
    { Roll_no: req.params.rollno },
    req.body,
    { new: true }
  );

  if (!person)
    return res.status(404).json({ message: "Not found" });

  res.json(person);
});

router.delete("/:rollno", authMiddleware, async (req, res) => {
  const result = await Person.findOneAndDelete({
    Roll_no: req.params.rollno
  });

  if (!result)
    return res.status(404).json({ message: "Not found" });

  res.json({ message: "Deleted successfully" });
});

app.use("/persons", router);

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});