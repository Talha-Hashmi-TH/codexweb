"use client";

import { useMemo, useState } from "react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const starterCourses = [
  { id: 1, course: "Calculus", day: "Mon", time: "8:00 AM", type: "Lecture" },
  { id: 2, course: "Chemistry Lab", day: "Tue", time: "10:00 AM", type: "Lab" },
  { id: 3, course: "Economics", day: "Thu", time: "1:00 PM", type: "Seminar" },
];

const starterAssignments = [
  { id: 1, title: "Chemistry lab report", course: "CHEM 204", due: "2026-06-11", progress: 78, priority: "High" },
  { id: 2, title: "Macroeconomics essay", course: "ECON 110", due: "2026-06-15", progress: 45, priority: "Medium" },
  { id: 3, title: "Calculus problem set", course: "MATH 221", due: "2026-06-20", progress: 25, priority: "Medium" },
];

const starterExams = [
  { id: 1, course: "Organic Chemistry", date: "2026-06-23", color: "violet" },
  { id: 2, course: "World History", date: "2026-07-02", color: "blue" },
  { id: 3, course: "Statistics", date: "2026-07-10", color: "green" },
];

function daysUntil(date) {
  const today = new Date();
  const target = new Date(`${date}T23:59:59`);
  const difference = target.getTime() - today.getTime();
  return Math.max(0, Math.ceil(difference / 86400000));
}

function dueLabel(date) {
  const days = daysUntil(date);
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}

export default function StudyPlanner() {
  const [courses, setCourses] = useState(starterCourses);
  const [courseForm, setCourseForm] = useState({ course: "", day: "Mon", time: "9:00 AM", type: "Study" });
  const [assignments, setAssignments] = useState(starterAssignments);
  const [assignmentForm, setAssignmentForm] = useState({ title: "", course: "", due: "2026-06-30", priority: "Medium" });
  const [exams, setExams] = useState(starterExams);
  const [examForm, setExamForm] = useState({ course: "", date: "2026-07-15", color: "violet" });

  const timetableRows = useMemo(() => {
    const times = Array.from(new Set(courses.map((item) => item.time))).sort((a, b) => new Date(`2026-01-01 ${a}`) - new Date(`2026-01-01 ${b}`));
    return times.map((time) => ({
      time,
      slots: days.map((day) => courses.find((item) => item.day === day && item.time === time)),
    }));
  }, [courses]);

  function addCourse(event) {
    event.preventDefault();
    if (!courseForm.course.trim()) return;
    setCourses((current) => [...current, { ...courseForm, id: Date.now() }]);
    setCourseForm((current) => ({ ...current, course: "" }));
  }

  function addAssignment(event) {
    event.preventDefault();
    if (!assignmentForm.title.trim()) return;
    setAssignments((current) => [...current, { ...assignmentForm, id: Date.now(), progress: 0 }]);
    setAssignmentForm((current) => ({ ...current, title: "", course: "" }));
  }

  function addExam(event) {
    event.preventDefault();
    if (!examForm.course.trim()) return;
    setExams((current) => [...current, { ...examForm, id: Date.now() }]);
    setExamForm((current) => ({ ...current, course: "" }));
  }

  return (
    <>
      <section className="section timetableSection" id="timetable">
        <div className="sectionHeader">
          <p className="eyebrow">Timetable generator</p>
          <h2>Turn class times, study goals, and breaks into a smart weekly grid.</h2>
        </div>
        <form className="plannerForm" onSubmit={addCourse}>
          <label>
            Course or study block
            <input value={courseForm.course} onChange={(event) => setCourseForm({ ...courseForm, course: event.target.value })} placeholder="Biology review" />
          </label>
          <label>
            Day
            <select value={courseForm.day} onChange={(event) => setCourseForm({ ...courseForm, day: event.target.value })}>
              {days.map((day) => <option key={day}>{day}</option>)}
            </select>
          </label>
          <label>
            Time
            <input value={courseForm.time} onChange={(event) => setCourseForm({ ...courseForm, time: event.target.value })} placeholder="2:00 PM" />
          </label>
          <label>
            Type
            <select value={courseForm.type} onChange={(event) => setCourseForm({ ...courseForm, type: event.target.value })}>
              <option>Lecture</option>
              <option>Lab</option>
              <option>Study</option>
              <option>Break</option>
            </select>
          </label>
          <button type="submit">Add to timetable</button>
        </form>
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                {days.map((day) => <th key={day}>{day}</th>)}
              </tr>
            </thead>
            <tbody>
              {timetableRows.map((row) => (
                <tr key={row.time}>
                  <td>{row.time}</td>
                  {row.slots.map((slot, index) => (
                    <td key={`${row.time}-${days[index]}`}>{slot ? <span className="slot"><strong>{slot.course}</strong><small>{slot.type}</small></span> : "Open study"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section split" id="assignments">
        <div>
          <p className="eyebrow">Assignment tracker</p>
          <h2>Know what is due, what matters most, and how close you are to done.</h2>
          <p className="sectionText">Priority badges and progress bars make it easy to choose the next task between lectures, work shifts, and campus activities.</p>
          <form className="miniForm" onSubmit={addAssignment}>
            <input value={assignmentForm.title} onChange={(event) => setAssignmentForm({ ...assignmentForm, title: event.target.value })} placeholder="Assignment title" />
            <input value={assignmentForm.course} onChange={(event) => setAssignmentForm({ ...assignmentForm, course: event.target.value })} placeholder="Course code" />
            <input type="date" value={assignmentForm.due} onChange={(event) => setAssignmentForm({ ...assignmentForm, due: event.target.value })} />
            <select value={assignmentForm.priority} onChange={(event) => setAssignmentForm({ ...assignmentForm, priority: event.target.value })}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button type="submit">Add assignment</button>
          </form>
        </div>
        <div className="assignmentStack">
          {assignments.map((assignment) => (
            <article className="assignmentCard" key={assignment.id}>
              <div className="assignmentTop">
                <div>
                  <h3>{assignment.title}</h3>
                  <p>{assignment.course || "General"} · Due {dueLabel(assignment.due)}</p>
                </div>
                <span>{assignment.priority}</span>
              </div>
              <div className="progressTrack" aria-label={`${assignment.progress}% complete`}>
                <div style={{ width: `${assignment.progress}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section exams" id="exams">
        <div className="sectionHeader centered">
          <p className="eyebrow">Exam countdown</p>
          <h2>Keep high-stakes dates impossible to miss.</h2>
        </div>
        <form className="examForm" onSubmit={addExam}>
          <input value={examForm.course} onChange={(event) => setExamForm({ ...examForm, course: event.target.value })} placeholder="Exam name" />
          <input type="date" value={examForm.date} onChange={(event) => setExamForm({ ...examForm, date: event.target.value })} />
          <select value={examForm.color} onChange={(event) => setExamForm({ ...examForm, color: event.target.value })}>
            <option value="violet">Violet</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
          </select>
          <button type="submit">Add exam</button>
        </form>
        <div className="examGrid">
          {exams.map((exam) => (
            <article className={`examCard ${exam.color}`} key={exam.id}>
              <p>{exam.course}</p>
              <strong>{daysUntil(exam.date)}</strong>
              <span>days left</span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
