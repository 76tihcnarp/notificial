import React from 'react'
import Login from './Login'
import { Link } from 'react-router-dom'
import './Home.css';
import computer from '../assets/computer.png';
import board from '../assets/board.png';
import nameplate from '../assets/nameplate.png';
import calendar from '../assets/calendar.png';
import plant from '../assets/plant.png';
import Calendar from './Calendar';
import { useState } from 'react';
import notices from '../components/Notices';


const Home = () => {

const [department, setDepartment] = useState("CSE");
const [selectedNotice, setSelectedNotice] = useState(null);

  return (
    <div className='scene'>

      {/* login */}
    <div className='okay'>
      <Link to="/login">
      <img className='okay' src={computer}></img>
      </Link>
      </div>

    {/* board */}

    <div >  
      <img className='board' src={board}></img> 
    </div>

 
<div className="board-notices">
  <h2>NOTICE BOARD</h2>

  {notices
    .filter(n => n.department === department)
    .map(n => (
      <div
        className="notice"
        key={n.id}
        onClick={() => setSelectedNotice(n)}
      >
        <h4>{n.title}</h4>
        <p>{n.date}</p>
      </div>
    ))}
</div>


{selectedNotice && (
  <div className="notice-popup">

    <button onClick={() => setSelectedNotice(null)}>
      ✕
    </button>

    <h2>{selectedNotice.title}</h2>

    <p>{selectedNotice.department} Department</p>
    <small>{selectedNotice.date}</small>

    <hr />

    <p>{selectedNotice.description}</p>

    {selectedNotice.attachment && (
      <a
        href={selectedNotice.attachment}
        target="_blank"
        rel="noreferrer"
      >
        View / Download Attachment
      </a>
    )}

  </div>
)}


     {/* nameplate */}

<div className="nameplate-container">
  <img className="np" src={nameplate} />

  <h3 className="department-name">{department} DEPARTMENT</h3>

  <select
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
  >
    <option value="CSE">CSE</option>
    <option value="ECE">ECE</option>
    <option value="IT">IT</option>
    <option value="ME">ME</option>
  </select>
</div>

   {/* calendar */}

   <div className="calendar-container">
  <img className="calendar" src={calendar} />
  <div className="day">
    <Calendar />
  </div>
</div>

    {/* plant */}

    <div >    
      <img className='plant' src={plant}></img>
     
    </div>

  

    </div>
  )
}

export default Home
