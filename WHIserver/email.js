const nodemailer = require('nodemailer');
const REQUEST_STATUS = require('./constants/requestStatus');

function cleanEnv(value) {
  if (!value) {
    return '';
  }

  return String(value).trim().replace(/^['"]|['"]$/g, '');
}

const mailUser = cleanEnv(process.env.USER_MAIL);
const mailPass = cleanEnv(process.env.PASSWORD_MAIL);

const transporter = nodemailer.createTransport({
  host: cleanEnv(process.env.MAIL_HOST) || 'smtp.office365.com',
  port: Number(process.env.MAIL_PORT) || 587,
  secure: false,
  auth: {
    user: mailUser,
    pass: mailPass,
  },
});

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMultiline(value = '') {
  return escapeHtml(value).replace(/\n/g, '<br>');
}

function buildHtmlEmail({ title, intro, requestNumber, subject, request, response, date, status, footer }) {
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f7f6;font-family:'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl;text-align:right;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7f6;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(15,23,42,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,#0f766e 0%,#14b8a6 100%);padding:28px 32px;text-align:right;">
              <p style="margin:0 0 8px;color:rgba(255,255,255,0.85);font-size:13px;font-weight:600;letter-spacing:0.04em;">מרכז מידע לבריאות האשה</p>
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;line-height:1.4;">${escapeHtml(title)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;text-align:right;color:#334155;">
              <p style="margin:0 0 20px;font-size:16px;line-height:1.8;color:#475569;">${escapeHtml(intro)}</p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
                <tr>
                  <td style="padding:18px 20px;text-align:right;">
                    <p style="margin:0 0 12px;font-size:12px;font-weight:700;color:#0f766e;letter-spacing:0.03em;">פרטי הפנייה</p>
                    ${requestNumber ? `<p style="margin:0 0 10px;font-size:14px;line-height:1.7;"><strong style="color:#0f172a;">מספר פנייה:</strong> ${escapeHtml(requestNumber)}</p>` : ''}
                    ${subject ? `<p style="margin:0 0 10px;font-size:14px;line-height:1.7;"><strong style="color:#0f172a;">נושא:</strong> ${escapeHtml(subject)}</p>` : ''}
                    ${date ? `<p style="margin:0 0 10px;font-size:14px;line-height:1.7;"><strong style="color:#0f172a;">תאריך:</strong> ${escapeHtml(date)}</p>` : ''}
                    ${status ? `<p style="margin:0;font-size:14px;line-height:1.7;"><strong style="color:#0f172a;">סטטוס:</strong> <span style="display:inline-block;padding:4px 10px;background:#ecfdf5;color:#0f766e;border-radius:999px;font-size:13px;font-weight:600;">${escapeHtml(status)}</span></p>` : ''}
                  </td>
                </tr>
              </table>

              ${request ? `
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;">
                <tr>
                  <td style="padding:18px 20px;text-align:right;">
                    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#64748b;letter-spacing:0.03em;">תוכן הפנייה</p>
                    <p style="margin:0;font-size:15px;line-height:1.9;color:#334155;">${formatMultiline(request)}</p>
                  </td>
                </tr>
              </table>` : ''}

              ${response ? `
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:8px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:12px;">
                <tr>
                  <td style="padding:20px 22px;text-align:right;">
                    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#0f766e;letter-spacing:0.03em;">תגובת הצוות</p>
                    <p style="margin:0;font-size:16px;line-height:1.9;color:#0f172a;">${formatMultiline(response)}</p>
                  </td>
                </tr>
              </table>` : ''}

              <p style="margin:24px 0 0;font-size:14px;line-height:1.8;color:#64748b;">${escapeHtml(footer)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:right;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#94a3b8;">הודעה זו נשלחה אוטומטית ממערכת הפניות.<br>אין להשיב למייל זה.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildMailContent({ iduser_request, subject, request, response, date, status }) {
  const requestNumber = iduser_request ? `#${iduser_request}` : '';

  if (status === REQUEST_STATUS.COMPLETED) {
    const mailSubject = `תגובה לפנייה שלך ${requestNumber}`;
    const text = [
      'שלום,',
      '',
      `התקבלה תגובה לפנייה שלך ${requestNumber}.`,
      '',
      `נושא: ${subject || ''}`,
      `הפנייה שלך: ${request || ''}`,
      `תגובתינו: ${response || ''}`,
      `תאריך: ${date || ''}`,
      `סטטוס: ${status}`,
    ].join('\n');

    const html = buildHtmlEmail({
      title: 'קיבלת תגובה לפנייה',
      intro: `שלום, התקבלה תגובה לפנייה שלך ${requestNumber}. להלן פרטי הפנייה והתגובה שלנו:`,
      requestNumber,
      subject,
      request,
      response,
      date,
      status,
      footer: 'תודה שפנית אלינו. נשמח לעמוד לרשותך בכל עת.',
    });

    return { subject: mailSubject, text, html };
  }

  if (status === REQUEST_STATUS.IN_PROGRESS) {
    const mailSubject = `הפנייה שלך ${requestNumber} בטיפול`;
    const text = [
      'שלום,',
      '',
      `הפנייה שלך ${requestNumber} נמצאת כעת בטיפול.`,
      '',
      `נושא: ${subject || ''}`,
      `תוכן הפנייה: ${request || ''}`,
      `תאריך: ${date || ''}`,
    ].join('\n');

    const html = buildHtmlEmail({
      title: 'הפנייה שלך בטיפול',
      intro: `שלום, הפנייה שלך ${requestNumber} נמצאת כעת בטיפול. נעדכן אותך כאשר תתקבל תגובה.`,
      requestNumber,
      subject,
      request,
      response: '',
      date,
      status,
      footer: 'תודה על סבלנותך.',
    });

    return { subject: mailSubject, text, html };
  }

  const mailSubject = `הפנייה שלך ${requestNumber} התקבלה`;
  const text = [
    'שלום,',
    '',
    'הפנייה שלך התקבלה בהצלחה ותטופל בהקדם.',
    '',
    `נושא: ${subject || ''}`,
    `תוכן הפנייה: ${request || ''}`,
    `תאריך: ${date || ''}`,
    `סטטוס: ${status || REQUEST_STATUS.PENDING}`,
  ].join('\n');

  const html = buildHtmlEmail({
    title: 'הפנייה התקבלה בהצלחה',
    intro: 'שלום, הפנייה שלך התקבלה במערכת ותטופל בהקדם האפשרי.',
    requestNumber,
    subject,
    request,
    response: '',
    date,
    status: status || REQUEST_STATUS.PENDING,
    footer: 'נעדכן אותך כאשר תתקבל תגובה.',
  });

  return { subject: mailSubject, text, html };
}

const sendEmail = async (UsersEmail, iduser_request, subject, request, response, date, status) => {
  if (!UsersEmail) {
    console.log('sendEmail skipped: no recipient email');
    return { ok: false, error: 'No recipient email' };
  }

  if (!mailUser || !mailPass) {
    console.log('sendEmail skipped: USER_MAIL or PASSWORD_MAIL missing in .env');
    return { ok: false, error: 'Mail credentials missing' };
  }

  const { subject: mailSubject, text, html } = buildMailContent({
    iduser_request,
    subject,
    request,
    response,
    date,
    status,
  });

  const mailOptions = {
    from: `"מרכז מידע לבריאות האשה" <${mailUser}>`,
    to: UsersEmail.toString(),
    subject: mailSubject,
    text,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${UsersEmail}:`, info.response);
    return { ok: true, response: info.response };
  } catch (error) {
    console.error(`Email send error to ${UsersEmail}:`, error.message);
    return { ok: false, error: error.message };
  }
};

module.exports = sendEmail;
