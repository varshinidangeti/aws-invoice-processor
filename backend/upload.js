const express = require('express');
const multer = require('multer');
const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

const s3 = new AWS.S3({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
});

const BUCKET_NAME = process.env.BUCKET_NAME;

router.post('/', upload.single('file'), async (req, res) => {
  const file = req.file;
  const fileExt = file.originalname.split('.').pop().toLowerCase();
  const allowedTypes = ['pdf', 'jpg', 'jpeg', 'png'];

  if (!allowedTypes.includes(fileExt)) {
    return res.status(400).json({ message: 'Unsupported file type' });
  }

  const key = `${uuidv4()}.${fileExt}`;

  try {
    await s3
      .putObject({
        Bucket: BUCKET_NAME,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      })
      .promise();

    res.status(200).json({ message: 'File uploaded successfully', key });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ message: 'Error uploading file' });
  }
});

module.exports = router;
