import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-[#e7e9f1] p-10">
      <div className="flex h-[calc(100vh-5rem)] overflow-hidden rounded-[32px] bg-white">
        <Sidebar />
        <div className="flex flex-col m-5 gap-4">
          <Header />
          
        </div>
      </div>
    </div>
  );
}

export default App;
