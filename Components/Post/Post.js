import React, { Component } from 'react'
import "./Post.css"
import { Avatar } from '@mui/material';
import postImage from "../images/postImage.jpg"
import jiff from "../images/jiff.jpg"

class Post extends Component {

  constructor(props){
    super(props);
    this.state = { 
      liked: false,
      likes: 120
    };
  }

  toggleLike = () => {
    this.setState(prevState => ({
      liked: !prevState.liked,
      likes: prevState.liked
        ? prevState.likes - 1
        : prevState.likes + 1
    }));
  };

  render() {
    return (
      <div className='post_container'>

        {/* HEADER */}
        <div className='post_header'>
          <Avatar className="post_image" src={this.props.dp}/>
          <div className='post_username'>{this.props.username}</div>
        </div>

        {/* POST IMAGE */}
        <div>
          <img src={this.props.image} width="610px" alt="post"/>
        </div>

        {/* ACTIONS */}
        <div className='post_actions'>
          <button onClick={this.toggleLike}>
            {this.state.liked ? "Liked" : "Like"}
          </button>
          <span>{this.state.likes}</span>
        </div>

      </div>
    )
  }
}

/* ✅ ONE defaultProps ONLY */
Post.defaultProps = {
  username: "Jiffritha",
  image: jiff,
  dp: ""
};

export default Post;
