const { DeleteObjectCommand } = require("@aws-sdk/client-s3");
const s3Client = require("./s3Client");
const env = require("../config/env");

const deleteFile = async (fileKey) => {
  const command = new DeleteObjectCommand({
    Bucket: env.awsBucketName,
    Key: fileKey,
  });

  await s3Client.send(command);

  return true;
};

module.exports = deleteFile;