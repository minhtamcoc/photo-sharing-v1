import React from "react";
import { Typography } from "@mui/material";

import "./styles.css";
import { useParams } from "react-router-dom";
import models from "../../modelData/models";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const { userId } = useParams();
  const user = models.userModel(userId);
  console.log(user);
  return (
    <>
    <Link to={`/photos/${userId}`}> View Photo</Link>
      <Typography variant="body1">
        Name: {user.first_name} {user.last_name}
      </Typography>
      <p>Location: {user.location}</p>
      <p>Description: {user.description}</p>
      <p>Occupation: {user.occupation}</p>
      
    </>
  );
}

export default UserDetail;
