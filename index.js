const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 1543; // Render साठी important

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let users = [];

app.get("/", (req, res) => {
  res.render("Home");
});

app.get("/info", (req, res) => {
  res.render("Info");
});

app.get("/save", (req, res) => {
  const { nm, age, ht, wt, gender } = req.query;

  const heightMeter = Number(ht) / 100;
  const bmi = (Number(wt) / (heightMeter * heightMeter)).toFixed(2);

  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal Weight";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  const user = { nm, age, ht, wt, gender, bmi, category };
  users.push(user);

  res.render("users", { user });
});

app.get("/users", (req, res) => {
  res.render("users", { user: null, users });
});

app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`);
});
