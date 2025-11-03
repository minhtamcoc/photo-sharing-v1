import React from "react";
import { Typography } from "@mui/material";

import "./styles.css";
import { useParams } from "react-router-dom";
import models from "../../modelData/models";
/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId);
  // console.log(photos.map(i=>i.file_name ));
  return (
    <Typography variant="body1">
      {photos.map((i) => (
        <div>
          <img src={`/images/${i.file_name}`} alt={"Photo"} />
          {i.comments && i.comments.length > 0 ? (
            i.comments.map((j) => <p>{j.comment}</p>)
          ) : (
            <p>No comment</p>
          )}
        </div>
      ))}
    </Typography>
  );
}

export default UserPhotos;
