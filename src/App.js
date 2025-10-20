import logo from './logo.svg';
import './App.css';
import React, { Fragment } from 'react';
import Hello from './components/Hello';
import Student from './components/Student'; 
import Employee from './components/Employee'; 

function App() {
  let name = "Jerry-Lee SOmera"
  let myStyle = {color:'blue', backgroundColor: 'yellow'}
  return (
    <Fragment>
      <h1 style={ {color:'red', backgroundColor: 'yellow'} }>Hello ReactJS</h1>
      <h2 style={myStyle}>{name}</h2>
      <Hello />
      <Student sid="101521229" fnm="Jerry-Lee" lnm="Somera" city="Toronto"/>
      <Employee />
    </Fragment>
    
  );
}

export default App;
