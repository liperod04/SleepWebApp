const AWS = require('aws-sdk');
const db = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
  try {
    const { userId, date } = JSON.parse(event.body);

    const params = {
      TableName: 'journalItems',
      Key: {
        userId,
        date
      }
    };

    const result = await db.get(params).promise();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*" // for frontend compatibility
      },
      body: JSON.stringify(result.Item || {})
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
