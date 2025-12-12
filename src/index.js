import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import {ThemeProvider , createTheme} from '@mui/material/styles'
import { legacy_createStore as createStore, applyMiddleware, compose } from "redux";
import reducers from "./reducers";
import { thunk } from "redux-thunk";
import App from "./App";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const theme = createTheme()

const store = createStore(
  reducers,
  composeEnhancers(applyMiddleware(thunk))
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <ThemeProvider theme={theme}>
  <Provider store={store}>
    <App />
  </Provider>
  </ThemeProvider>
);