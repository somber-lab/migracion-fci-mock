import "./App.css";
import Routing from "./components/Routing";
import { UserProvider } from "./context/UserContext";
import { WavesProvider } from "./context/WavesContext";


const App = () => {
  return (
    <UserProvider>
      <WavesProvider>
        <Routing />
      </WavesProvider>
    </UserProvider>
  );
};



export default App;
