import './App.css';
import {BrowserRouter as Router, Switch, Route} from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';
import TopBar from './Components/TopBar';
import About from './Components/About';
import Service1 from './Components/Service1'
import Service2 from './Components/Service2'
import Service3 from './Components/Service3'
import Contact from './Components/Contact'
import Info from './Components/Info'

function App() {
  return (
    <Router>
      <TopBar />
      <Switch>
        <Route exact path='/about'>
          <About/>
        </Route>

        <Route exact path='/service1'>
          <Service1 />
        </Route>

        <Route exact path='/service2'>
          <Service2 />
        </Route>

        <Route exact path='/service3'>
          <Service3 />
        </Route>

        <Route exact path='/contact'>
          <Contact />
        </Route>

        <Route exact path='/info'>
          <Info />
        </Route>

      </Switch>
    </Router>
  );
}

export default App;
