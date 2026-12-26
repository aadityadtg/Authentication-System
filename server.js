import app from "./src/app.js";
import connectDB from "./src/config/database.js";

connectDB();
app.listen(3333,()=>{

    console.log("Server is running on port 3333");
})








