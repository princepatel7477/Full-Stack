import Welcome from "./components/Welcome";
import Student from "./components/Student";

function App() {
  return (
    <>
      <div className="bg-[#EB45FF] mt-10 hover:bg-red-500">
        My first react app
      </div>

      <Welcome />
      <br />  
      <Student />
    </>
  );
}

export default App;