import React from 'react'
import { Link } from 'react-router-dom'
import PersonalAreaAccess from '../../components/PersonalAreaAccess'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone'
import ArticleIcon from '@mui/icons-material/Description'
import SchoolIcon from '@mui/icons-material/School'
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism'
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety'
import './home.css'
import HeartListicle from '../images/HeartListicle.jpg'
import heart from '../images/heart.jpg'
import heartFead from '../images/heartFead.jpg'

const services = [
  { icon: <ArticleIcon />, title: 'מאגר מידע ומאמרים', text: 'מידע רפואי בסיסי, מאמרים וחומרי קריאה ממקורות מקצועיים, מוגשים בצורה ברורה ונגישה.' },
  { icon: <SchoolIcon />, title: 'הרצאות וקורסים', text: 'ערבי הרצאות, קורסי בריאות וימי עיון בנושאים מבוקשים ומותאמים לנשים בקהילה.' },
  { icon: <QuestionAnswerIcon />, title: 'מענה אישי', text: 'אפשרות לפנות, לשאול ולקבל הכוונה למידע רלוונטי, מתוך רגישות ודיסקרטיות.' }
]

const stats = [
  { number: '2005', label: 'שנת תחילת פעילות הקו הפתוח' },
  { number: '3,500+', label: 'פניות שטופלו לאורך השנים' },
  { number: '24/7', label: 'אפשרות להשארת הודעה בקו הפתוח' }
]

const Home = () => {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-kicker"><FavoriteBorderIcon /> מרכז מידע לבריאות האשה - בני ברק</span>
          <h1>ידע רפואי נגיש, מכבד ומותאם לנשים בקהילה</h1>
          <p>
            מרכז המידע לבריאות האשה, שהוקם ביוזמת רו"ח שושנה גולדפינגר, מסייע לנשים לקבל מידע רפואי בסיסי, חומרי קריאה, הרצאות ומענה אישי באווירה מקצועית ודיסקרטית.
          </p>
          <div className="home-actions">
            <Link className="home-primary-btn" to="/articleRating">מאמרים מקצועיים</Link>
            <PersonalAreaAccess className="home-secondary-btn">שליחת שאלה</PersonalAreaAccess>
          </div>
        </div>
        <div className="home-hero-visual">
          <img src={heart} alt="בריאות האשה" />
          <div className="home-phone-card">
            <LocalPhoneIcon />
            <div>
              <span>הקו הפתוח</span>
              <strong>03-6787377</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-stats" aria-label="נתוני פעילות המרכז">
        {stats.map((item) => (
          <div className="home-stat" key={item.label}>
            <strong>{item.number}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="home-intro">
        <div>
          <span className="home-section-label">על המרכז</span>
          <h2>מרכז שפועל מתוך שליחות, מקצועיות ורגישות</h2>
        </div>
        <p>
          המרכז פועל בבני ברק ומנגיש מידע רפואי בסיסי לציבור הנשים. מתנדבות המרכז מסייעות באיתור חומר מקצועי ממקורות מגוונים, והפעילות מתקיימת בשיתוף אנשי מקצוע ובגיבוי קהילתי ורבני.
        </p>
      </section>

      <section className="home-services">
        {services.map((service) => (
          <article className="home-service-card" key={service.title}>
            <div className="home-card-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </section>

      <section className="home-feature">
        <div className="home-feature-image">
          <img src={HeartListicle} alt="מידע רפואי לנשים" />
        </div>
        <div className="home-feature-content">
          <span className="home-section-label">מה מקבלים אצלנו?</span>
          <h2>מידע מסודר שמגיע עד אלייך</h2>
          <p>
            ניתן לפנות לקו הפתוח ולבקש מאמרים וחומר מתוך מאגרי מידע עדכניים. החומר ניתן ללא תשלום, במטרה להנגיש ידע רפואי בסיסי בשפה ברורה ומכבדת.
          </p>
          <ul>
            <li>מידע בנושאי בריאות האשה בשלבי החיים השונים</li>
            <li>חומרי קריאה, מאמרים והפניות למקורות מקצועיים</li>
            <li>קורסי בריאות, הרצאות וימי עיון לקהילה</li>
          </ul>
        </div>
      </section>

      <section className="home-trust">
        <article>
          <EmojiEventsIcon />
          <h3>פרס יושבת ראש הכנסת לאיכות חיים</h3>
          <p>המרכז זכה בפרס על פעילות בשירות החברה והקהילה להגברת המודעות לבריאות נשים במגזרים השונים.</p>
        </article>
        <article>
          <VolunteerActivismIcon />
          <h3>צוות מתנדבות מסור</h3>
          <p>הפניות מטופלות מתוך אחריות, רגישות ורצון אמיתי לעזור לנשים לקבל מידע מתאים ונגיש.</p>
        </article>
        <article>
          <HealthAndSafetyIcon />
          <h3>מידע מתוך אחריות</h3>
          <p>המרכז מנגיש מידע רפואי בסיסי ואינו מחליף ייעוץ רפואי אישי או הפניה לרופא.</p>
        </article>
      </section>

      <section className="home-community">
        <div className="home-community-content">
          <span className="home-section-label">הפעילות שלנו</span>
          <h2>קו פתוח, ספרייה בריאותית והרצאות לקהילה</h2>
          <p>לצד המענה הטלפוני, המרכז מקיים פעילות קהילתית הכוללת הרצאות, קורסים וימי עיון בנושאים בריאותיים חשובים. באתר ניתן לעיין במאמרים, להכיר קורסים ולשלוח שאלה באזור האישי.</p>
          <div className="home-actions">
            <Link className="home-primary-btn" to="/courses">לקורסים</Link>
            <Link className="home-secondary-btn" to="/information">עוד על המרכז</Link>
          </div>
        </div>
        <img src={heartFead} alt="פעילות קהילתית" />
      </section>

      <section className="home-cta">
        <h2>צריכה מידע רפואי בסיסי או חומר מקצועי?</h2>
        <p>השאירי פנייה באזור האישי או התקשרי לקו הפתוח: 03-6787377</p>
        <div className="home-actions">
          <PersonalAreaAccess className="home-primary-btn">פנייה באזור האישי</PersonalAreaAccess>
          <Link className="home-secondary-btn" to="/articleRating">עיון במאמרים</Link>
        </div>
      </section>
    </main>
  )
}

export default Home
