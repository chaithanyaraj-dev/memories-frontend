import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deletePost, likePost } from "../../../actions/posts";

import {
  CardBox,
  Media,
  Overlay2,
  ContentBox,
  ActionButtons,
  HeartOverlay,
} from "./styles";

const Post = ({ post, setCurrentId }) => {
  const dispatch = useDispatch();
  const [showHeart, setShowHeart] = useState(false);

  const handleDoubleTap = () => {
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 600);
  };

  return (
    <CardBox>
      {/* Heart animation */}
      {showHeart && <HeartOverlay>❤️</HeartOverlay>}

      {/* Image */}
      <Media
        src={post.selectedFile}
        alt={post.title}
        onDoubleClick={handleDoubleTap}
      />

      {/* Creator + Date */}
      <div style={{ padding: "8px 12px" }}>
        <p style={{ margin: 0, fontWeight: "600", fontSize: "14px" }}>
          {post.creator}
        </p>
        <p style={{ margin: 0, marginTop: "2px", fontSize: "12px", color: "gray" }}>
          {new Date(post.createdAt).toLocaleString()}
        </p>
      </div>

      {/* Tags */}
      <Overlay2>#{post.tags}</Overlay2>

      {/* Title + Message */}
      <ContentBox>
        <h2>{post.title}</h2>
        <p>{post.message}</p>
      </ContentBox>

      {/* Buttons */}
      <ActionButtons>
        <button onClick={() => setCurrentId(post._id)}>EDIT</button>

        <button onClick={() => dispatch(likePost(post._id))}>
          LIKE {post.likeCount}
        </button>

        <button style={{ color: "red" }} onClick={() => dispatch(deletePost(post._id))}>
          DELETE
        </button>
      </ActionButtons>
    </CardBox>
  );
};

export default Post;