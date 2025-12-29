import React, { Component } from 'react'
import "./MainPage.css"
import Post from '../Post/Post'
import postImage from "../images/postImage.jpg"
export class MainPage extends Component {
     constructor(props){
        super(props);
        this.state = {
            posts: [
                {id: 1, username: "Johanna", image: postImage},
                {id: 2, username: "Jiffritha", image: postImage}
            ]
         }
    }
  render() {
    return (
      <div>
        {this.state.posts.map(post=>(
            <Post
               key={post.id}
               username={post.username}
               image={post.image}
               />
        ))}
    
      </div>
    )
  }
}
export default MainPage