const express = require('express');
const methodOverride = require('method-override');
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views", './views');

app.use(express.static("./public"));
app.use(methodOverride("_method"));

const connectDB = require('./config/dbConnect');

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
	res.send('Hello World!!');
});

app.use("/contacts", require("./routes/contactRoutes"));

app.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});