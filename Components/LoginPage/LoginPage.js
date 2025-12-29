import React, { Component } from "react";
import Grid from "@mui/material/Grid";
import './LoginPage.css';
import insta from "../images/insta.jpg";
import logo from "../images/logo.jpg";
import font from "../images/font.png";
import fb from "../images/fb.png";
import store from "../images/store.png";

class LoginPage extends Component {
  constructor(props){
    super(props);
    this.state = {
      username: "",
      password: "",
      error: ""
    };
  }

  // Handles username input
  handleUsername = (e) => {
    this.setState({ username: e.target.value });
  };

  // Handles password input
  handlePassword = (e) => {
    this.setState({ password: e.target.value });
  };

  // Login button click
  handleLogin = () => {
    const { username, password } = this.state;

    if(username === "" || password === ""){
      this.setState({ error: "Please enter username and password" });
    } else {
      this.setState({ error: "" });
      alert(`Logged in as ${username}`);
    }
  };

  render() {
    return (
      <div>
        <Grid container spacing={20} sx={{ padding: 2 }}>

          <Grid item xs={3}></Grid>

          <Grid item xs={6}>
            <div className="loginpage_main">

              {/* LEFT IMAGE */}
              <div className="loginpage_left">
                <img src={insta} alt="insta" width="450"/>
              </div>

              {/* RIGHT LOGIN FORM */}
              <div className="loginpage_right">

                <div className="loginpage_rightcomponent">
                  <img className="loginpage_font" src={font} alt="font"/>

                  <div className="loginpage_signin">
                    <input
                      className="loginpage_text"
                      type="text"
                      placeholder="Phone number, email or username"
                      value={this.state.username}
                      onChange={this.handleUsername}
                    />

                    <input
                      className="loginpage_text"
                      type="password"
                      placeholder="Password"
                      value={this.state.password}
                      onChange={this.handlePassword}
                    />

                    <button
                      className="login_button"
                      onClick={this.handleLogin}
                    >
                      Sign In
                    </button>

                    {/* Error message */}
                    {this.state.error && (
                      <div style={{ color: "red", marginTop: "10px" }}>
                        {this.state.error}
                      </div>
                    )}
                  </div>

                  <div className="login_ordiv">
                    <div className="login_divider"></div>
                    <div className="login_or">OR</div>
                    <div className="login_divider"></div>
                  </div>

                  <div className="login_fb">
                    <img src={fb} width="15px" style={{ marginRight: "5px" }} alt="fb" />
                    <span>Login with Facebook</span>
                  </div>
                </div>

                <div className="loginpage_signupoption">
                  <div className="loginpage_signin">
                    Don't have an account? Sign up
                  </div>
                </div>

                <div className="loginpage_signup">
                  Get the app
                </div>

                <div className="image">
                  <img src={store} alt="store"/>
                </div>

              </div>
            </div>
          </Grid>

          <Grid item xs={3}></Grid>

        </Grid>
      </div>
    );
  }
}

export default LoginPage;
