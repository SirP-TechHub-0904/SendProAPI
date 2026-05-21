const path = require("path");

const slugifyFileName = (originalName, username = "user") => {
  const extension = path.extname(originalName).toLowerCase();
  const nameWithoutExt = path.basename(originalName, extension);

  const cleanUser = username
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const cleanName = nameWithoutExt
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${cleanUser}-${cleanName}-${Date.now()}${extension}`;
};

module.exports = slugifyFileName;