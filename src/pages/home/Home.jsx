import { useState, useEffect } from "react";
import React, { Suspense } from "react";
import ErrorBoundary from "../../components/ErrorBoundary";

import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import Masthead from '../../components/masthead/Masthead'

import './home.css';

function Home() {
  const bookkeeper = require("../../articles/bookkeeper.json");

  bookkeeper.sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  })

  //Fugly
  const Preview1 = React.lazy(() => import(`../../articles/${bookkeeper[0].path}/preview.jsx`));
  const Preview2 = React.lazy(() => import(`../../articles/${bookkeeper[1].path}/preview.jsx`));
  
  return (
    <div className="wrapper">
    <Masthead />
    <Navbar />
    <div className="home">
      <div className="me cool-bg gallery-item">
        <img className='pfp' src={require('../../images/pfp.png')}></img>
        {/* <img className='pfp' src={require('../../images/pfp_old.jpg')}></img> */}
        <p>I am me. I like coding and more recently crochet. Fan of linux customization. Would love to do research.</p>
        <p>This is my website, which I made primarily to store posts for personal notes and to point to for people interested. I also like having a pretty website. Information on this website might become outdated since I don't update the website often</p>
        <a href='https://github.com/DvorakDwarf'>See stuff I made on Github</a>
      </div>
      <Suspense fallback={<div>Loading article because react sucks and is no fun and is safe :( ...</div>}>
        <ErrorBoundary>
          <div className="gallery-item">
            <Preview1 />
          </div>
          <div className="gallery-item">
            <Preview2 />
          </div>
        </ErrorBoundary>
      </Suspense>
      <div className="extra-credits">      
        <span>Color theme is <a href='https://github.com/SweetPastel'>SweetPastel</a></span>
        <span>Art by <a href='https://twitter.com/noellemonade'>@noellemonade</a></span>
        <span>Help from <a href='https://github.com/zeromero-dev'>zeromero</a></span>
      </div>
    </div>
    <div className="cool-people">
      <div className="love">
        <span>Some cool people whose websites I've found</span>
        <span>(<i>If you are one of these I'd love to talk</i>)</span>
      </div>
      <div className="_8831">
        <a href='https://yugoslavia.best/'> <img src={require('../../images/blinchik.gif')} alt="Engineer TF2 with the text 'Blinchik' on the right"></img> </a>
        <a href="https://spax.zone/"><img src="https://spax.zone/buttons/spaxdotzone.gif" alt="The text 'Spax Dot Zone' on a starry background, the 'Dot' text is blinking"/> </a>
        <a href='https://notnite.com/'> <img src={require('../../images/notnite.png')} alt="The text 'Notnite' on a checkerboard background"></img> </a>
	      <a href='https://sdomi.pl/'><img src="//sdomi.pl/img/button.bmp" alt="An 88x31 button. Witch hat on the left, text 'sdomi' on the right. The background is procedurally generated every 30 or so seconds." title="sdomi's webpage"/> </a>   
        <a href='https://dark-firepit.cloud/'> <img src={require('../../images/dark-firepit.png')} alt="A purple flame firepit left of text saying 'dark-firepit'"></img> </a>
        <a href="https://lobokoni.neocities.org/"><img src="https://lobokoni.neocities.org/button.png" alt="The text 'Lobokoni' split in the middle by a cute character" /></a>
      </div>
      <div className="love">
        <span>These people don't have a banner but I'd like to put them here anyway:</span>
        <span><a href="https://100r.co/site/home.html">100 Rabbits</a></span>
      </div>
    </div>
    <Footer />
    </div>
  );
}

export default Home;
