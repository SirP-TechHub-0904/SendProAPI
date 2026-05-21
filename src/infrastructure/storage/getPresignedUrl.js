const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const s3Client = require("./s3Client");
const env = require("../config/env");

const getPresignedUrl = async (fileKey) => {
  const command = new GetObjectCommand({
    Bucket: env.awsBucketName,
    Key: fileKey,
  });

  return await getSignedUrl(s3Client, command, {
    expiresIn: 604800,
  });
};

module.exports = getPresignedUrl;