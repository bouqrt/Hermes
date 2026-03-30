import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";


const tasks = [
  { id: 1, title: "Apprendre React", completed: false },
  { id: 2, title: "Faire le projet", completed: true }
];


function App() {
  return (
    <div>
      <h1>Productivity Dashboard</h1>
      {/* On passe les tasks à TaskList */}
      <TaskList tasks={tasks} />
    </div>
  );
}


export default App;