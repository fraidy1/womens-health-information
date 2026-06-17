import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import AutocompleteComponent from '../../components/AutocompleteComponentProps ';
import ImageButten from './ImageButten';
import './courses.css';

const CourseList = () => {
  const location = useLocation();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setIsLoading(true);
      try {
        const { data: _courses } = await axios.get('http://localhost:3600/api/course');
        if (!cancelled) {
          setCourses(Array.isArray(_courses) ? _courses : []);
          setError('');
        }
      } catch (err) {
        console.log(err);
        if (!cancelled) {
          setError('לא ניתן לטעון את הקורסים כרגע');
          setCourses([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [location.key]);

  const handleCourseDeleted = (idcourse) => {
    setCourses((prev) => prev.filter((course) => course.idcourse !== idcourse));
  };

  return (
    <main className="courses-page">
      <div className="courses-shell">
        <header className="courses-topbar">
          <p className="courses-eyebrow">למידה והעשרה</p>
          <h1>קורסים והרצאות</h1>
          <p className="courses-lead">
            מפגשים, קורסים וימי עיון בנושאי בריאות האישה — מוגשים בצורה נגישה,
            מקצועית ומותאמת לקהילה.
          </p>
        </header>

        <div className="courses-toolbar">
          <span className="courses-count">
            {isLoading ? 'טוען...' : `${courses.length} קורסים זמינים`}
          </span>
          <div className="courses-search">
            <AutocompleteComponent
              path="course"
              searchType="חיפוש קורס"
              setData={setCourses}
              optionLabel="topic"
              sx={{ width: '100%' }}
            />
          </div>
        </div>

        {isLoading && (
          <div className="courses-state">
            <strong>טוען קורסים...</strong>
            <span>רגע אחד, אנחנו מביאות את המידע העדכני.</span>
          </div>
        )}

        {!isLoading && error && (
          <div className="courses-state">
            <strong>שגיאה בטעינה</strong>
            <span>{error}</span>
          </div>
        )}

        {!isLoading && !error && courses.length > 0 && (
          <div className="courses-grid">
            {courses.map((course) => (
              <ImageButten
                key={course.idcourse}
                course={course}
                onCourseDeleted={handleCourseDeleted}
              />
            ))}
          </div>
        )}

        {!isLoading && !error && courses.length === 0 && (
          <div className="courses-state">
            <strong>לא נמצאו קורסים</strong>
            <span>נסי לחפש מונח אחר או חזרי מאוחר יותר.</span>
          </div>
        )}
      </div>
    </main>
  );
};

export default CourseList;
