import ReactVideoPlayer from './ReactVideoPlayer';
import ReactPlayer from 'react-player';
import './App.css';
// import './vid.css';

import vid from './videos/Kutralam Falls  - Drone View.mp4'
function App() {
  return (
        // <>
        // <div className="container_videopage">
        //   <div className="container2_videopage">
        //     <div className="display_video"></div>
        //     <video  src={vid} className="video_ShowVideo_videoPage" controls autoPlay></video>
        //     <ReactPlayer url='./videos/Kutralam Falls  - Drone View.mp4' />
        //   </div>
        // </div>
        // </>




    <div className="vid">
      <h2>Video Player</h2>
       <ReactVideoPlayer url={'./videos/VID_20240201160049.mp4'}/>
       <h3>RCB vs SAR | Nokia Champions Leauge T20 2011 | Virat Kohli Batting</h3>
    </div>



    // <div className="vid">
    //   <h2>Video Player</h2>
    //     <ReactPlayer light={true} controls={true} url={'https://youtu.be/c38i0f0Q08o?si=LVwKTB4iA4zq0EjU'} height="500px" width="750px"/>
    //     <h3>How to Install React on Windows 10/11 [2024 Update] Create React Project</h3>
    // </div>
   
  );
}

export default App;
