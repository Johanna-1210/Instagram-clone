import React, { Component } from 'react'
import "./StatusBar.css"
import { Avatar } from '@mui/material';
import statusimg from "../images/statusimg.jpg"

export class StatusBar extends Component {
     constructor(props){
        super(props);
        this.state = { 
            stories: ["Johanna", "Jiffritha", "Jofina", "Sharone"]
        }
    }
  render() {
    return (
      <div className='statusbar_container'>
        {this.state.stories.map((name, index)=>(
             <div className='status' key={index}>
            <Avatar className='statusbar_status' src={statusimg}/>
            <div className='statusbar_text'>{name}</div>
          </div>

        ))}
       

        </div>

      
    )
  }
}

export default StatusBar