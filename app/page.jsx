import StudyPlanner from "./components/StudyPlanner";

const tasks = ["Generate conflict-free class timetable", "Balance study blocks with breaks", "Track assignment status", "Count down to exams"];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <nav className="nav" aria-label="Main navigation">
          <div className="brand">
            <span className="brandMark">SP</span>
            <span>Study Planner</span>
          </div>
          <div className="navLinks">
            <a href="#timetable">Timetable</a>
            <a href="#assignments">Assignments</a>
            <a href="#exams">Exams</a>
          </div>
        </nav>

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Built for college students</p>
            <h1>Plan your semester without living in your calendar.</h1>
            <p className="heroText">
              Generate a balanced weekly timetable, track every assignment, and keep exam deadlines visible from one focused dashboard.
            </p>
            <div className="actions">
              <a className="primaryButton" href="#timetable">Build my week</a>
              <a className="secondaryButton" href="#assignments">View tracker</a>
            </div>
          </div>

          <div className="plannerCard" id="planner" aria-label="Weekly study planner preview">
            <div className="cardHeader">
              <div>
                <p className="cardKicker">Today&apos;s focus</p>
                <h2>Tuesday Study Flow</h2>
              </div>
              <span className="pill">Auto balanced</span>
            </div>
            <div className="focusList">
              {tasks.map((task, index) => (
                <div className="focusItem" key={task}>
                  <span>{index + 1}</span>
                  <p>{task}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StudyPlanner />
    </main>
  );
}
