import mongoose from "mongoose";

const uri = "mongodb+srv://Mujahid123:Mujahid860@data.iq5encn.mongodb.net/restaurantDB?retryWrites=true&w=majority";

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Failed to connect:", err.message);
    process.exit(1);
  });
