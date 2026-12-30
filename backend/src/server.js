require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const logger = require("./utils/logger");
const User = require("./models/User");
const ImportRecord = require("./models/ImportRecord");

const PORT = process.env.PORT || 5000;

const MIN_JWT_SECRET_LENGTH = 32;

/**
 * stops the app if JWT_SECRET is missing or too short
 * @returns {void}
 */
const checkJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < MIN_JWT_SECRET_LENGTH) {
    throw new Error(
      `JWT_SECRET must be at least ${MIN_JWT_SECRET_LENGTH} characters`,
    );
  }
};

/**
 * connects to the database, then starts the server
 * @returns {Promise<void>}
 */
const startServer = async () => {
  try {
    checkJwtSecret();
    await connectDB();
    await User.init();
    await ImportRecord.init();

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
