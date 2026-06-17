require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const sendEmail = require('../email');
const REQUEST_STATUS = require('../constants/requestStatus');

const testRecipient = process.argv[2];

if (!testRecipient) {
  console.log('Usage: node scripts/test-email.js recipient@email.com');
  process.exit(1);
}

sendEmail(
  testRecipient,
  0,
  'בדיקת מערכת',
  'זוהי הודעת בדיקה מהמערכת',
  '',
  new Date().toISOString().slice(0, 16).replace('T', ' '),
  REQUEST_STATUS.IN_PROGRESS
).then((result) => {
  if (result.ok) {
    console.log('SUCCESS: test email sent');
    process.exit(0);
  }

  console.log('FAILED:', result.error);
  process.exit(1);
});
