require("dotenv").config();

const env = {
  port: process.env.PORT || 5000,
  appUrl: process.env.APP_URL || `http://localhost:${process.env.PORT || 5000}`,

  databaseUrl: process.env.DATABASE_URL,

  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",

  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID,
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  awsRegion: process.env.AWS_REGION,
  awsBucketName: process.env.AWS_S3_BUCKET_NAME,
};

module.exports = env;