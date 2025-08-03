const express = require('express');
const AWS = require('aws-sdk');
require('dotenv').config();

const router = express.Router();

AWS.config.update({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY
});

const docClient = new AWS.DynamoDB.DocumentClient();

router.get('/', async (req, res) => {
  try {
    const data = await docClient.scan({
      TableName: process.env.DYNAMODB_TABLE
    }).promise();

    res.json(data.Items);
  } catch (err) {
    console.error('DynamoDB error:', err);
    res.status(500).json({ error: 'Failed to fetch invoices' });
  }
});

module.exports = router;
