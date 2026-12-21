const dotenv = require("dotenv");
dotenv.config();

const connectdb = require("./config/db");
const app = require("./app");

const PORT = process.env.PORT || 5001;

connectdb();

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});