require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const logger = require("./utils/logger");
const User = require("./models/User");

const PORT = process.env.PORT || 5000;

/**
 * connects to the database, then starts the server
 * @returns {Promise<void>}
 */
const startServer = async () => {
  try {
    await connectDB();
        await User.init();

    app.listen(PORT, (error) => {
      if (error) {
        logger.error(error, "failed to start server");
        process.exit(1);
      }

      logger.info(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error(error, "failed to start the app");
    process.exit(1);
  }
};

startServer();
