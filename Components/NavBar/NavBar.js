import React, { Component } from 'react';
import './NavBar.css';
import { Grid } from '@mui/material';
import insta_logo from "../images/insta_logo.png";
import home from "../images/home.jpg";
import message from "../images/message.png";
import find from "../images/find.jpg";
import reaact from "../images/reaact.jpg";
import { Avatar } from '@mui/material';
import dp from "../images/dp.jpg";

class NavBar extends Component {

  constructor(props){
    super(props);
    this.state = { 
      search: ""
    };
  }

  // ✅ Handler must be OUTSIDE constructor
  handleSearch = (e) => {
    this.setState({ search: e.target.value });
  };

  render(){
    return(
      <div>
        <div className='NavBar_barContent'>
          <Grid container spacing={20} sx={{ padding: 2 }}>

            <Grid item xs={2}></Grid>

            <Grid item xs={6}>
              <img src={insta_logo} width="105px" alt="logo"/>
            </Grid>

            <Grid item xs={4}>
              <input
                type='text'
                className='NavBar_searchBar'
                placeholder='Search'
                value={this.state.search}
                onChange={this.handleSearch}
              />
            </Grid>

            <Grid item xs={3} className="NavBar_icons">
              <img className="NavBar_img" src={home} width="25px" alt="home"/>
              <img className="NavBar_img" src={message} width="25px" alt="message"/>
              <img className="NavBar_img" src={find} width="25px" alt="find"/>
              <img className="NavBar_img" src={reaact} width="25px" alt="react"/>
              <Avatar src={dp} className='NavBar_img' />
            </Grid>

            <Grid item xs={1}></Grid>

          </Grid>
        </div>
      </div>
    );
  }
}

export default NavBar;
