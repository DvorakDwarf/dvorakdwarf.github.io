import '../../default.css';
import './theme.css';
import React from "react";
import session1 from './session1.pdf'
import session2 from './session2.pdf'
import session3 from './session3.pdf'
// import Scramble from 'react-scramble'
import { useScrambledTitle } from '../../ScrambledTitle';

import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../components/footer/Footer';

function Hi() {
  const meta = require("./meta.json");

  const date = new Date(meta.date).toLocaleDateString('en-us', {
    year:"numeric", 
    month:"short",
    day:"2-digit"
    }) // "Jul 2021 Friday"


  return (
    <div className="SONGBIRDS">
      <Navbar />
     <article>
      <div className="cover">
        {useScrambledTitle(meta.title)}
        <time>{date}</time>
        <img className='thumbnail' src={require('./images/Chevalier.png')}></img>
        <hr/>
      </div>
      <main>  
        <p>I played Songbirds TTRPG by Snow and wanted to share the play 
          reports I made along the way. The whole thing was typeset in Typst
           and I left a repository with the <a href='https://github.com/DvorakDwarf/songbirds_play_reports'>source</a> 
           in case anybody was interested in how to write a similar style of 
           thing.</p>
        
        <embed src={session1} width="100%" height="1080px"/>
        <p> </p>
        <embed src={session2} width="100%" height="1080px"/>
        <p> </p>
        <embed src={session3} width="100%" height="1080px"/>

      </main>
    </article>
    <Footer />
    </div>
  );
}

export default Hi;
