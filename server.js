require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const startListening = (port) => {
      const server = app.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });

      server.on("error", (error) => {
        if (error.code === "EADDRINUSE") {
          console.warn(`Port ${port} is in use, trying ${port + 1}`);
          startListening(port + 1);
          return;
        }

        console.error("Server Start Error:", error.message);
        process.exit(1);
      });
    };

    startListening(Number(PORT));

  } catch (error) {
    console.error("DB Connection Error:", error.message);
    process.exit(1);
  }
};

startServer();