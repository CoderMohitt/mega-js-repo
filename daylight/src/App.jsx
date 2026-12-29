import { TaskProvider } from './context/TaskContext'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import Greeting from './components/dashboard/Greeting'
import StatsRow from './components/dashboard/StatsRow'
import TaskList from './components/tasks/TaskList'
import NewTaskModal from './components/tasks/NewTaskModal'
import MiniCalendar from './components/widgets/MiniCalendar'
import FocusCard from './components/widgets/FocusCard'

export default function App() {
  return (
    <TaskProvider>
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1 px-6 py-6 lg:px-10">
          <TopBar />

          <div className="mt-10">
            <Greeting />
          </div>

          <div className="mt-8">
            <StatsRow />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
            <TaskList />

            <aside className="flex flex-col gap-5">
              <MiniCalendar />
              <FocusCard />
              {/* Quote goes here (file 21) */}
            </aside>
          </div>
        </main>
      </div>

      <NewTaskModal />
    </TaskProvider>
  )
}