// import logo from './logo.svg';
import myPro from'./96340.jpg';
import Student from './component/student';
import './App.css';
import Header from './component/headers';
import ReactState from './component/ReactState';
import FormText from'./component/FormText';
import RadioFrom from './component/RadioForm';
import MultiCheckBox from './component/MultiCheckBox';
function App() {
  return (
  <>
   <Header/>
   <Student name='Harit Kaewchuay' no='13' section='Digital Business Technology' pic={myPro}/>;
   <ReactState />
   <FormText />
   <RadioFrom />
   <MultiCheckBox />
   </>
  );
}

export default App;