import React from 'react'
import { Link } from 'react-router-dom'
import PersonalAreaAccess from '../../components/PersonalAreaAccess'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ArticleIcon from '@mui/icons-material/Description'
import SchoolIcon from '@mui/icons-material/School'
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer'
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'
import GroupsIcon from '@mui/icons-material/Groups'
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary'
import './info.css'

const services = [
  { icon: <ArticleIcon />, title: 'מאמרים מקצועיים', text: 'מאגר מאמרים נגיש וברור בנושאי בריאות האישה, עם מידע מסודר שמסייע להבין ולקבל החלטות מתוך ידע.' },
  { icon: <SchoolIcon />, title: 'קורסים והרצאות', text: 'קורסים, מפגשים והרצאות בנושאים רפואיים ובריאותיים, בהגשה נעימה ומותאמת לציבור הנשים.' },
  { icon: <QuestionAnswerIcon />, title: 'אזור אישי לשאלות', text: 'אפשרות לשלוח שאלה אישית ולקבל מענה מסודר, מקצועי ודיסקרטי ישירות באזור האישי.' }
]

const values = [
  { icon: <VerifiedUserIcon />, title: 'אמינות', text: 'מידע אחראי ומקצועי ממקורות מהימנים.' },
  { icon: <FavoriteBorderIcon />, title: 'רגישות', text: 'יחס מכבד, קשוב ומותאם לכל פונה.' },
  { icon: <GroupsIcon />, title: 'קהילה', text: 'חיבור בין ידע מקצועי לצרכים אמיתיים מהשטח.' },
  { icon: <LocalLibraryIcon />, title: 'נגישות', text: 'תוכן ברור, מסודר וזמין בכל זמן.' }
]

const Information = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-kicker">מרכז מידע לבריאות האישה</span>
          <h1>מידע רפואי אמין, נגיש ומותאם לנשים</h1>
          <p>האתר שלנו מרכז ידע, מאמרים, קורסים ואפשרות לפנייה אישית, כדי שכל אישה תוכל לקבל מידע ברור ומכבד במקום אחד.</p>
          <div className="about-actions">
            <Link className="about-primary-btn" to="/articleRating">למאמרים</Link>
            <Link className="about-secondary-btn" to="/courses">לקורסים</Link>
          </div>
        </div>
        <div className="about-hero-card">
          <FavoriteBorderIcon className="about-hero-icon" />
          <h2>ליווי מתוך ידע ורגישות</h2>
          <p>אנחנו כאן כדי להנגיש מידע רפואי בשפה ברורה, באווירה מכבדת ובדיסקרטיות מלאה.</p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-section-title">
          <span>מי אנחנו</span>
          <h2>מרכז שמחבר בין מידע מקצועי לצורך אישי</h2>
          <p>מרכז המידע לבריאות האישה נועד לסייע לנשים לקבל תשובות, להעמיק ידע ולהכיר אפשרויות פעולה בתחומי בריאות שונים. האתר משלב תוכן מקצועי, קורסים ושירות אישי לשאלות.</p>
        </div>
      </section>

      <section className="about-services">
        {services.map((service) => (
          <article className="about-service-card" key={service.title}>
            <div className="about-card-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </section>

      <section className="about-values">
        <div className="about-values-content">
          <span>הערכים שלנו</span>
          <h2>מקצועיות, דיסקרטיות ונגישות</h2>
          <p>כל חלק באתר נבנה כדי לאפשר קבלת מידע בצורה נעימה, מסודרת וברורה, תוך שמירה על כבוד הפונה ועל תחושת ביטחון.</p>
        </div>
        <div className="about-values-grid">
          {values.map((value) => (
            <div className="about-value-item" key={value.title}>
              {value.icon}
              <div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-steps">
        <h2>איך זה עובד?</h2>
        <div className="about-steps-grid">
          <div><strong>1</strong><span>קוראים מאמרים מקצועיים</span></div>
          <div><strong>2</strong><span>נרשמים לקורסים והרצאות</span></div>
          <div><strong>3</strong><span>שולחים שאלה באזור האישי</span></div>
          <div><strong>4</strong><span>מקבלים מענה מסודר ומכבד</span></div>
        </div>
      </section>

      <section className="about-cta">
        <h2>רוצה להתחיל?</h2>
        <p>בחרי את הדרך שמתאימה לך: לקרוא, ללמוד או לשלוח שאלה אישית.</p>
        <div className="about-actions">
          <PersonalAreaAccess className="about-primary-btn">שליחת שאלה</PersonalAreaAccess>
          <Link className="about-secondary-btn" to="/articleRating">עיון במאמרים</Link>
        </div>
      </section>
    </main>
  )
}

export default Information
