const { PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const s3Client = require("./s3Client");
const env = require("../config/env");
const slugifyFileName = require("../../shared/helpers/slugifyFileName");

const uploadFile = async (file, folder = "uploads", username = "user") => {
  const cleanFileName = slugifyFileName(file.originalname, username);
  const fileKey = `${folder}/${cleanFileName}`;

  const uploadCommand = new PutObjectCommand({
    Bucket: env.awsBucketName,
    Key: fileKey,
    Body: file.buffer,
    ContentType: file.mimetype,
  });

  await s3Client.send(uploadCommand);

  const getCommand = new GetObjectCommand({
    Bucket: env.awsBucketName,
    Key: fileKey,
  });

  const presignedUrl = await getSignedUrl(s3Client, getCommand, {
    expiresIn: 604800,
  });

  return {
    fileKey,
    fileUrl: `https://${env.awsBucketName}.s3.${env.awsRegion}.amazonaws.com/${fileKey}`,
    presignedUrl,
  };
};

module.exports = uploadFile;