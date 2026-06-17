require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const mysql = require('mysql2/promise');

const displayNames = [
  { iduser: 9, firstName: 'שרה', lastName: 'כהן' },
  { iduser: 13, firstName: 'מיכל', lastName: 'לוי' },
  { iduser: 7, firstName: 'רונית', lastName: 'אברהם' },
  { iduser: 11, firstName: 'דנה', lastName: 'פרץ' },
  { iduser: 8, firstName: 'עדי', lastName: 'רוזן' },
  { iduser: 12, firstName: 'נועה', lastName: 'שמש' },
];

const comments = [
  { idarticle: 1, iduser: 9, content: 'מאמר מצוין! קיבלתי ממנו כלים פרקטיים לפני שתכננו הריון שני.', rating: 5, date: '2026-03-12' },
  { idarticle: 1, iduser: 13, content: 'הסבר ברור ונגיש. ממליצה לכל מי שמתכננת להרות בקרוב.', rating: 5, date: '2026-03-18' },
  { idarticle: 1, iduser: 7, content: 'הרגשתי שהמידע כתוב בשפה פשוטה ולא מפחיד. תודה רבה.', rating: 4, date: '2026-04-02' },
  { idarticle: 3, iduser: 11, content: 'הטיפים לתזונה בריאה היו ממש שימושיים לי ביומיום.', rating: 5, date: '2026-02-20' },
  { idarticle: 3, iduser: 8, content: 'אהבתי את הדוגמאות לארוחות פשוטות שאפשר להכין במהירות.', rating: 4, date: '2026-02-28' },
  { idarticle: 5, iduser: 9, content: 'המאמר עזר לי להבין מה מחכה לי לפני הבדיקה. הרגשתי הרבה יותר רגועה.', rating: 5, date: '2026-01-15' },
  { idarticle: 5, iduser: 12, content: 'מידע מקצועי ומרגיע. שווה לשתף עם כל מי שמתלבטת.', rating: 5, date: '2026-01-22' },
  { idarticle: 6, iduser: 13, content: 'הסבר מעולה על ניהול סוכרת בחיי היומיום. למדתי דברים חדשים.', rating: 4, date: '2026-03-05' },
  { idarticle: 6, iduser: 7, content: 'מאמר חשוב ומדויק. הייתי שמחה לראות עוד דוגמאות לתפריט יומי.', rating: 4, date: '2026-03-11' },
  { idarticle: 8, iduser: 11, content: 'לא ידעתי שהמחלה הזו כל כך נפוצה בנשים. תודה על ההסברה.', rating: 5, date: '2026-02-08' },
  { idarticle: 8, iduser: 8, content: 'כתיבה רגישה ומכבדת. הרגשתי שמדברים אליי בגובה העיניים.', rating: 5, date: '2026-02-14' },
  { idarticle: 9, iduser: 9, content: 'המאמר סידר לי את המושגים לפני שיחה עם הרופאת. מאוד מומלץ.', rating: 5, date: '2026-04-10' },
  { idarticle: 9, iduser: 13, content: 'הסבר מקיף על היסטרוסקופיה ועל מה חשוב לשאול בביקור.', rating: 4, date: '2026-04-16' },
  { idarticle: 10, iduser: 12, content: 'לראשונה הבנתי את הקשר בין רירית הרחם להצלחת ההריון. מאמר מלמד.', rating: 5, date: '2026-05-01' },
  { idarticle: 10, iduser: 7, content: 'מידע ברור ומעודד. שמרתי את המאמר כדי לחזור אליו שוב.', rating: 5, date: '2026-05-07' },
  { idarticle: 11, iduser: 11, content: 'המדריך עזר לי להבין את היתרונות והחסרונות של כל אפשרות.', rating: 4, date: '2026-01-28' },
  { idarticle: 11, iduser: 8, content: 'שאלות מעשיות ותשובות ישירות. בדיוק מה שחיפשתי.', rating: 5, date: '2026-02-03' },
  { idarticle: 12, iduser: 9, content: 'מאמר מעניין על קשר בין תזונה לכאבי ראש. קראתי בעיון.', rating: 4, date: '2026-03-20' },
  { idarticle: 12, iduser: 13, content: 'הסבר מקצועי בלי יותר מדי ז׳רגון רפואי. נהניתי לקרוא.', rating: 4, date: '2026-03-27' },
  { idarticle: 17, iduser: 12, content: 'מאמר קצר ומדויק. אהבתי את הגישה המעשית.', rating: 5, date: '2026-06-01' },
  { idarticle: 17, iduser: 7, content: 'תוכן מעניין וקליל. מתאים גם למי שרק מתחילה ללמוד על הנושא.', rating: 4, date: '2026-06-05' },
];

async function recalculateArticleRating(connection, idarticle) {
  const [rows] = await connection.query(
    'SELECT rating FROM response_articles WHERE idarticle = ? AND rating > 0',
    [idarticle]
  );

  if (!rows.length) {
    await connection.query('UPDATE articles SET rating = 0, users = 0 WHERE idarticle = ?', [idarticle]);
    return;
  }

  const average = rows.reduce((sum, row) => sum + Number(row.rating), 0) / rows.length;
  await connection.query('UPDATE articles SET rating = ?, users = ? WHERE idarticle = ?', [
    Number(average.toFixed(1)),
    rows.length,
    idarticle,
  ]);
}

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_DB,
  });

  for (const user of displayNames) {
    await connection.query(
      'UPDATE users SET firstName = ?, lastName = ? WHERE iduser = ?',
      [user.firstName, user.lastName, user.iduser]
    );
  }

  await connection.query('DELETE FROM response_articles');
  await connection.query('ALTER TABLE response_articles AUTO_INCREMENT = 1');

  for (const comment of comments) {
    await connection.query(
      'INSERT INTO response_articles (date, content, idarticle, rating, iduser) VALUES (?, ?, ?, ?, ?)',
      [comment.date, comment.content, comment.idarticle, comment.rating, comment.iduser]
    );
  }

  const articleIds = [...new Set(comments.map((item) => item.idarticle))];
  for (const idarticle of articleIds) {
    await recalculateArticleRating(connection, idarticle);
  }

  await connection.end();
  console.log(`Seeded ${comments.length} article comments successfully.`);
}

seed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
