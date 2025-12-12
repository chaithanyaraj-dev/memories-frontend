// client/src/components/Posts/Posts.js
import React from "react";
import { useSelector } from "react-redux";
import Post from "./Post/Post";

import { MainContainer, PostsColumn} from "./styles";

const Posts = ({ setCurrentId }) => {
  const posts = useSelector((state) => state.posts);

  return (
    <MainContainer>
      <PostsColumn>
        {(!posts || posts.length === 0) ? (
          <div>No posts</div>
        ) : (
          posts.map((post) => (
            <Post key={post._id} post={post} setCurrentId={setCurrentId} />
          ))
        )}
      </PostsColumn>

      
    </MainContainer>
  );
};

export default Posts;