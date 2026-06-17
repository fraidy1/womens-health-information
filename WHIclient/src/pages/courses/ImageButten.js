import { useContext } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import PlaceIcon from '@mui/icons-material/Place';
import PaymentsIcon from '@mui/icons-material/Payments';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import GroupsIcon from '@mui/icons-material/Groups';
import { AuthContext } from '../../context/authContex';
import { getImageUrlWithCacheBust } from '../../utils/imageUrl';
import CourseRegister from './CourseRegister';
import CourseDetails from './courseDetails';
import Update from './update';
import Delete from './delete';
import './courses.css';

export default function ImageButten({ course, onCourseDeleted }) {
  const {
    idcourse,
    lecturer,
    maxRegisters,
    cost,
    numLecture,
    picture,
    address,
    minage,
    maxage,
    topic,
  } = course;

  const { role } = useContext(AuthContext);
  const imageUrl = getImageUrlWithCacheBust(picture);

  return (
    <article className="course-card">
      <div
        className="course-card-image"
        style={{ backgroundImage: imageUrl ? `url(${imageUrl})` : undefined }}
      >
        {role === 'ADMIN' && (
          <div className="course-card-admin">
            <Update idcourse={idcourse} />
            <Delete idcourse={idcourse} onDeleted={() => onCourseDeleted?.(idcourse)} />
          </div>
        )}
      </div>

      <div className="course-card-body">
        <div>
          <h2 className="course-card-topic">{topic}</h2>
          <p className="course-card-lecturer">מרצה: {lecturer}</p>
        </div>

        <div className="course-card-meta">
          {cost != null && (
            <span className="course-meta-chip">
              <PaymentsIcon />
              {cost === 0 ? 'ללא עלות' : `₪${cost}`}
            </span>
          )}
          {numLecture != null && (
            <span className="course-meta-chip">
              <MenuBookIcon />
              {numLecture} מפגשים
            </span>
          )}
          {(minage != null || maxage != null) && (
            <span className="course-meta-chip">
              <GroupsIcon />
              גילאים {minage}-{maxage}
            </span>
          )}
          {address && (
            <span className="course-meta-chip">
              <PlaceIcon />
              {address}
            </span>
          )}
          {maxRegisters != null && (
            <span className="course-meta-chip">
              <PersonIcon />
              עד {maxRegisters} משתתפות
            </span>
          )}
        </div>

        <div className="course-card-actions">
          <CourseDetails course={course} />
          <CourseRegister />
        </div>
      </div>
    </article>
  );
}
