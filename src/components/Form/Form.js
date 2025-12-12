import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import FileBase from "react-file-base64";
import { createPost, updatePost } from "../../actions/posts";

import {
  FormWrapper,
  FormHeading,
  InputField,
  TextArea,
  SubmitButton,
  ClearButton,
  ButtonsRow,
} from "./styles";

const Form = ({ currentId, setCurrentId }) => {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts);

  const post = currentId ? posts.find((p) => p._id === currentId) : null;

  const [postData, setPostData] = useState({
    creator: "",
    title: "",
    message: "",
    tags: "",
    selectedFile: "",
  });

  // AUTO-FILL when editing
  useEffect(() => {
    if (post) setPostData(post);
  }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentId) {
      dispatch(updatePost(currentId, postData));
    } else {
      dispatch(createPost(postData));
    }

    clear();
  };

  const clear = () => {
    setCurrentId(null);
    setPostData({
      creator: "",
      title: "",
      message: "",
      tags: "",
      selectedFile: "",
    });
  };

  return (
    <FormWrapper>
      <FormHeading>{currentId ? "Editing" : "Creating"} a Memory</FormHeading>

      <InputField
        placeholder="Creator"
        value={postData.creator}
        onChange={(e) => setPostData({ ...postData, creator: e.target.value })}
      />

      <InputField
        placeholder="Title"
        value={postData.title}
        onChange={(e) => setPostData({ ...postData, title: e.target.value })}
      />

      <TextArea
        placeholder="Message"
        value={postData.message}
        onChange={(e) =>
          setPostData({ ...postData, message: e.target.value })
        }
      />

      <InputField
        placeholder="Tags (comma separated)"
        value={postData.tags}
        onChange={(e) => setPostData({ ...postData, tags: e.target.value })}
      />

      <div style={{ margin: "10px 0" }}>
        <FileBase
          type="file"
          multiple={false}
          onDone={({ base64 }) =>
            setPostData({ ...postData, selectedFile: base64 })
          }
        />
      </div>

      <ButtonsRow>
        <SubmitButton onClick={handleSubmit}>
          {currentId ? "Update" : "Submit"}
        </SubmitButton>

        <ClearButton onClick={clear}>Clear</ClearButton>
      </ButtonsRow>
    </FormWrapper>
  );
};

export default Form;