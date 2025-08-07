import React from 'react'
import { Accordion } from './../../components/ui2/Accordian';
import data from './SyllaybusData';

function ProgramList({ course_id }) {
 
  const course = data.find((item) => item.id === course_id);

  if (!course) return <p>Course not found.</p>;

  const semesters = course.syllabus[0];

  return (
    <>
      <div className='p-4  mt-4 bg-white rounded-lg shadow-md my-2 dark:bg-alishblue-200'>
        <div>
        {
          Object.entries(semesters).map(([semesterName, semesterData], idx) => (
            <Accordion
              key={`${course.id}-${semesterName}`}
              title={`${semesterName.toUpperCase()}`}
              className='bg-background text-foreground my-2 lg:my-1 xl:my-2 '
            >
              <ul className={`list-disc  pl-5 `} style={{listStyle:"Square"}}>
                {semesterData.subjects.map((subject, subIdx) => (
                  <li key={subIdx} className='py-2 px-2'>
                  <span className='pr-2'>  {subject.code} </span> - <span className='pl-3'> {subject.name}</span>
                  </li>
                ))}
              </ul>
            </Accordion>
          ))
        }
        </div>
      </div>
    </>
  );

}

export default ProgramList