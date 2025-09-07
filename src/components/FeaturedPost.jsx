import {
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
const useStyles = makeStyles({
  title: {
    fontSize: 40,
    fontFamily: 'Montserrat',
  },
  cover: {
    backgroundImage: `url(https://images.unsplash.com/photo-1745282322383-8ec67cc895b6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D) !important`,
    backgroundPosition: 'center',
    padding: '35px 25px',
  },
});

const FeaturedPost = () => {
  const classes = useStyles();
  return (
    <Card className={classes.cover}>
      <CardContent className={classes.textContainer}>
        <Typography className={classes.title} gutterBottom>
          Title of a longer featured blog post
        </Typography>
        <Typography variant="h5">
          Multiple lines of text that form the lede, informing new readers
          quickly and efficiently about what's most interesting in this post's
          contents.
        </Typography>
      </CardContent>
      <CardActions>
        <Button variant="text" className={classes.btn}>
          Read More...
        </Button>
      </CardActions>
    </Card>
  );
};

export default FeaturedPost;
