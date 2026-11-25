import React from 'react'
import Login from './Login'
import { Link } from 'react-router-dom'
import './Home.css';
import computer from '../assets/computer.png';
import board from '../assets/board.png';
import nameplate from '../assets/nameplate.png';
import calendar from '../assets/calendar.png';
import plant from '../assets/plant.png';

const Home = () => {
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

     {/* nameplate */}

    <div >    
      <img className='np' src={nameplate}></img>
    </div>

   {/* calendar */}

    <div >    
      <img className='calendar' src={calendar}></img>
    </div>

    {/* plant */}

    <div >    
      <img className='plant' src={plant}></img>
    </div>

    </div>
  )
}

export default Home
