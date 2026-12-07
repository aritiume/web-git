const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));

const connectDB = require('./config/dbConnect');

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
	res.redirect('/contacts');
});

app.use("/contacts", require("./routes/contactRoutes"));

if (require.main === module) {
	app.listen(port, () => {
		console.log(`Server is running on http://localhost:${port}`);
	});
}

module.exports = app;