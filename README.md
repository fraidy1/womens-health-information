# מרכז מידע לבריאות האשה

מערכת ווב לניהול והצגת מידע מקצועי בנושאי בריאות האישה.

## תכונות עיקריות

- מאמרים וקורסים עם דירוג ותגובות
- אזור אישי לשליחת פניות ומעקב אחר סטטוס
- ממשק ניהול לאדמין (מאמרים, קורסים, מענה לפניות)
- שליחת מייל אוטומטית למשתמשת כשמתקבלת תגובה לפנייה
- הרשמה, התחברות והרשאות (משתמש / אדמין / אורח)

## טכנולוגיות

| שכבה | טכנולוגיה |
|------|-----------|
| Frontend | React, Material UI |
| Backend | Node.js, Express, Sequelize |
| Database | MySQL |

## דרישות מקדימות

- [Node.js](https://nodejs.org/) (גרסה 18 ומעלה מומלץ)
- [MySQL](https://dev.mysql.com/downloads/)
- [Git](https://git-scm.com/)

## התקנה והרצה

### 1. שכפול הפרויקט

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd finalProjectWHI
```

### 2. מסד נתונים

צרי בסיס נתונים ב-MySQL:

```sql
CREATE DATABASE womens_health_information;
```

### 3. שרת (Backend)

```bash
cd WHIserver
npm install
```

העתיקי את קובץ ההגדרות:

```bash
copy .env.example .env
```

ערכי את `.env` עם הפרטים שלך (MySQL, JWT, מייל).

הרצת השרת:

```bash
npm run dev
```

השרת יעלה על: `http://localhost:3600`

> בפעם הראשונה Sequelize ייצור/יעדכן את הטבלאות אוטומטית.

### 4. קליינט (Frontend)

בטרמינל נפרד:

```bash
cd WHIclient
npm install
npm start
```

האתר ייפתח ב: `http://localhost:3000`

## הגדרת מייל (אופציונלי)

לשליחת מיילים כשמתקבלת תגובה לפנייה:

1. השתמשי בחשבון Gmail עם **אימות דו-שלבי**
2. צרי **סיסמת אפליקציה** ב-[Google App Passwords](https://myaccount.google.com/apppasswords)
3. עדכני ב-`.env`:
   - `USER_MAIL` — כתובת Gmail
   - `PASSWORD_MAIL` — סיסמת האפליקציה (16 תווים)
   - `MAIL_HOST=smtp.gmail.com`
   - `MAIL_PORT=587`

בדיקת שליחת מייל:

```bash
cd WHIserver
npm run test-email -- recipient@example.com
```

## סקריפטים שימושיים (שרת)

| פקודה | תיאור |
|-------|--------|
| `npm start` | הרצת השרת |
| `npm run dev` | הרצה עם nodemon (פיתוח) |
| `npm run test-email -- email@example.com` | בדיקת שליחת מייל |
| `npm run seed-comments` | מילוי תגובות דוגמה למאמרים |

## מבנה הפרויקט

```
finalProjectWHI/
├── WHIclient/     # React frontend
├── WHIserver/     # Node.js API + MySQL
└── README.md
```

## הערות חשובות

- **אל תעלי את קובץ `.env` ל-Git** — הוא מכיל סיסמאות וסודות
- תמונות מועלות נשמרות ב-`WHIserver/public/images/`
- ה-API רץ על פורט 3600; הקליינט על פורט 3000
- ליצירת משתמש אדמין — הרשמי כמשתמש רגיל ועדכני את השדה `role` ל-`ADMIN` בטבלת `users` ב-MySQL

## רישיון

פרויקט לימודי / סיום לימודים.
