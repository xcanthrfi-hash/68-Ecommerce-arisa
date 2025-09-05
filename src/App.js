//import logo from './logo.svg';
import Student from'./compoonent/student';
import './App.css';
import Header from'./compoonent/header';
import ReactState from './compoonent/ReactSta';

function App() {
  return (
    <>
      <Header/>
      <Student name='Arisa Janfai'no='16'section='ส1 ธด.4'/>
      <ReactState/>
    </>
  );
}

export default App;
