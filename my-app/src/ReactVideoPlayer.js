import React from 'react';
import {DefaultPlayer as Video} from 'react-html5video';
import 'react-html5video/dist/styles.css';

import introVideo from './videos/VID_20240201160049.mp4';
import thum from './img/thumb.jpg';

const ReactVideoPlayer = () => {
  return (
    
    <Video autoPlay loop
    poster={thum}
    onCanPlayThrough={()=>{
        console.log('video play')
    }}
    >
    <source src={introVideo} type="video/webm" />
    </Video>
  );
};

export default ReactVideoPlayer;
