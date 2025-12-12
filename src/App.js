/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Container, AppBar, Grow, Grid } from "@mui/material";
import { useDispatch } from "react-redux";

import { getPosts } from "./actions/posts";
import memories from "./images/image.jpeg";
import Posts from "./components/Posts/Posts";
import Form from "./components/Form/Form";

import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";



const App = () => {

   const handleLogout = () => {
    localStorage.removeItem("authToken");
    window.location.reload();
  } 

  const [showSignup, setShowSignup] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    if (loggedIn) dispatch(getPosts());
  }, [loggedIn, dispatch]);

 

  return (
    <div>

      {/* ▸ SHOW LOGIN / SIGNUP ONLY IF NOT LOGGED IN */}
      {!loggedIn && (
        showSignup ? (
          <Signup onSwitch={() => setShowSignup(false)} />
        ) : (
          <Login 
            onSwitch={() => setShowSignup(true)}
            onLoginSuccess={() => setLoggedIn(true)}   // IMPORTANT
          />
        )
      )}

      {/* ▸ SHOW MEMORIES PAGE ONLY IF LOGGED IN */}
      {loggedIn && (
       <Container 
  maxWidth="lg"
  style={{
    background: "linear-gradient(135deg, #eacff7 0%, #c6d6f8 40% , white 75%)",
    marginTop: "40px",
    minHeight: "100vh",
    paddingBottom: "40px",
  }}
>
          <AppBar 
  position="static" 
  color="inherit" 
  style={{ borderRadius: "12px", padding: "10px 20px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}
>
  <div 
    style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center",
      padding: "10px 20px"
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
      <img src={memories} alt="logo" height="50" />
      <h2 style={{ margin: 0, fontWeight: "700", color: "#333" }}>Memories</h2>
    </div>

    <button
      style={{
        background: "#4c8bf5",
        color: "white",
        border: "none",
        padding: "8px 16px",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "600"
      }}
      onClick={handleLogout}
    >
      Logout
    </button>
  </div>
</AppBar>
          <Grow in>
            <Container>
              <Grid
                container
                justifyContent="center"
                alignItems="flex-start"
                spacing={3}
                style={{ marginTop: "20px" }}
              >

                {/* POSTS LEFT */}
                <Grid item xs={12} sm={6} md={7} lg={7}>
                  <Posts setCurrentId={setCurrentId} />
                </Grid>

                {/* FORM RIGHT */}
                <Grid item xs={12} sm={5} md={4} lg={3}>
                  <Form
                    currentId={currentId}
                    setCurrentId={setCurrentId}
                  />
                </Grid>

              </Grid>
            </Container>
          </Grow>
        </Container>
      )}
    </div>
  );
};

export default App;