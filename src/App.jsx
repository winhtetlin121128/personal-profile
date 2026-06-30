import React from 'react';
import night from '/public/icons/night.png'
import day from '/public/icons/day.png'
import {TypeAnimation} from 'react-type-animation'
import profile from './assets/background/profile.png'
import arrow from '/public/icons/arrow.png'
import github from '/public/icons/github.png'
import discord from '/public/icons/discord.png'
import telegram from '/public/icons/telegram.png'
import about from '/public/icons/about.png'
import education from '/public/icons/education.png'
import work from '/public/icons/work.png'
import future from '/public/icons/future.png'
import aboutdata from './assets/data/about.json'

import resume from './assets/resume.pdf'
import Projectcom from './components/project.jsx'
import Disableclick from './hook/disableclick.js'


import stack from './assets/data/Tech.json'
import { 
  Reacticon,
  JavaScript,
  HTML5,
  CSS3,
  TypeScript,
  Tailwindcss,
  JSONIcon,
  SQL,
  Github,
  Figma
} from './stock.js'

const techImages = {
  Reacticon,
  JavaScript,
  HTML5,
  CSS3,
  TypeScript,
  Tailwindcss,
  JSONIcon,
  SQL,
  Github,
  Figma
};


const App = () => {
  const telelink = 'https://t.me/shee_0614';
  const dislink = 'https://discord.gg/vrHtksfA';
  Disableclick()

  return (
    // Main Container
    <div className='main-container'>
      {/* start main part */}

      <div className='h-[100vh] bg-[url(./assets/background/background.png)] bg-no-repeat bg-center h-[100vh]' >

        {/* Menubar */}
        <nav className='h-[80px] flex items-center justify-between pr-10 pl-10'>
        <h3 className='logo text-[#64A9F8] text-[20px] p-3'>Julian</h3>

        <div className='flex gap-2'>
          <ul className='menu-element text-[#fff] flex rounded-[30px] h-[40px] text-[13px]'>
            <li className='bg-[#c6dae756]'>Home</li>
            <li>Blog</li>
            <li>Project</li>
            <li>Contact</li>
          </ul>

          <div className='bg-[#1028386b] backdrop-blur w-30 h-[40px] rounded-[30px] flex '>
            <button className='bg-[#c6dae756] w-15 h-[40px] rounded-[30px] flex justify-center items-center'>
              <img src={night} className='w-[15px] h-[15px]'/>
            </button>
            <button className='w-15 h-[40px] rounded-[10px] flex justify-center items-center'>
              <img src={day} className='w-[15px] h-[15px]'/>
            </button>
          </div>
        </div>
      </nav>

        {/* Top Main Page */}
        <section className='pl-13 pt-10 flex items-center'>
          <div className='w-[50%]'>
            <h1 className='text-[32px] text-[#1D64E4] font-[losevkaCharonMono]'>Hello, I'm</h1>
            
            <h2 className='text-[64px] text-[#ffff] text-[Inter] font-bold'>Win Htet Lin</h2>

            <TypeAnimation
              sequence={[
                'Frontend Engineer',
                1000,
                'UI/UX Designer',
                1000,
                'Video Editor',
                1000,
                'IT Supporter'
                ,1000

              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className='inline-block text-[32px] font-[losevkaCharonMono] text-[#AB67EC] '
            />

            <div className='flex mt-3'>
              <div className='w-[35px] h-[5px] bg-[#1D64E4] rounded-l-[30px]'></div>
              <div className='w-[20px] h-[5px] bg-[#AB67EC] rounded-r-[30px]'></div>
            </div>

            <p className='text-[#ffff]/30 font-[Itim] text-[20px] w-74 mt-10'>I create beautiful and responsive 
              web applications with modern 
              technologies.
            </p>

            <div className='flex mt-10   gap-10'>
              <button className='bg-[#1951F8] w-[158px] h-[40px] flex justify-center items-center font-[Cursive] text-[15px] text-[#ffff]/70 gap-3 rounded-[5px] cursor-pointer'> View My Work <img src={arrow} className='w-5 h-5' /></button>
              <a href={resume} download='resume' className='font-[Cursive] text-[15px] text-[#ffff]/80 h-[40px] w-[100px] items-center flex justify-center'>Download CV</a>
            </div>

            <div className='link-account flex gap-3 h-[40px] w-[160px] mt-7 justify-start'>
              <a href="github"><img src={github}/></a>
              <a href={dislink}><img src={discord}/></a>
              <a href={telelink}><img src={telegram} alt="" /></a>
            </div>

          </div>

          <div className='w-[50%] flex justify-center items-center h-[100%] mt-[-100px]'>
              <div className='border-[#ffff]/20 border w-[490px] h-[300px] rounded-[15px] bg-[#7073AF]/10 backdrop-blur-[3px]'>
                <img src={profile} className='w-[496px] mt-[-68px]'/>
              </div>
          </div>
        </section>
      </div>

      {/* About page */}
      <div className='h-[210vh] bg-[#010411] pt-10 '>
        <h1 className='font-[IndieFlower] text-[32px] text-[#AB8FEA]/30 text-center'> - - - Want to know? - - -</h1>

        <div className='midbar flex left-25  rotate-90 absolute top-330'>
          <img src={about} className='w-10 h-10  rotate-270'/>
          <span className='text-[#fff] text-[30px] items-center flex justify-center mt-[-7px] ml-5 mr-5'>- - - - - - - - - - - </span>

          <img src={work} className='w-10 h-10  rotate-270'/>
          <span className='text-[#fff] text-[30px] items-center flex justify-center mt-[-7px] ml-5 mr-5'>- - - - - - - - - - -</span>

          <img src={education} className='w-10 h-10  rotate-270'/>
          <span className='text-[#fff] text-[30px] items-center flex justify-center mt-[-7px] ml-5 mr-5'>- - - - - - - - - - -</span>

          <img src={future} className='w-10 h-10  rotate-270'/>
          <span className='text-[#fff] text-[30px] items-center flex justify-center mt-[-7px] ml-5 mr-5'>- - - - - - - - - - -</span>
        </div>

        <div className='flex h-[210vh] pb-20'>
              <div className='about-first w-[50%] h-full flex pt-44 pr-15 flex-col items-end gap-45'>
                {
                  aboutdata.map(element => {

                    let isId = element.id === 2;
                    

                    return(
                      <div key={element.key}>
                        <h1 className='text-[#fff]/50 font-[Inder] text-[15px]'>{isId ? element.pre : ""}</h1>
                        <h3 className='text-[#fff] font-[Inter] text-[32px] font-bold mt-2'>{isId ? element.title : ""}</h3>
                        <p className='text-[#fff]/50 w-100 text-[13px] mt-5'>{isId ? element.text : ""}</p>
                        {isId? <button className='border-[#B69AE8] border w-[100px] h-[27px] rounded-[5px] mt-7 text-[#ffff] text-[13px] cursor-pointer'>See More</button> : ""}
                      </div>
                    )
                  })
                }
              </div>

              <div className='about-second w-[50%] h-full pl-20 flex flex-col gap-43 pt-15'>
                {
                  aboutdata.map(element => {

                    let isId = element.id === 1;
                    

                    return(
                      <div key={element.key}>
                        <h1 className='text-[#fff]/50 font-[Inder] text-[15px]'>{isId ? element.pre : ""}</h1>
                        <h3 className='text-[#fff] font-[Inter] text-[32px] font-bold mt-2'>{isId ? element.title : ""}</h3>
                        <p className='text-[#fff]/50 w-100 text-[13px] mt-5'>{isId ? element.text : ""}</p>
                        {isId? <button className='border-[#B69AE8] border w-[100px] h-[27px] rounded-[5px] mt-7 text-[#ffff] text-[13px] cursor-pointer'>See More</button> : ""}
                      </div>
                    )
                  })
                }
              </div>
        </div>
        
      </div>

      {/* Vertical Scroll Infinite */}
      <div className='vertical-scroll-infinte'>

        <h1 className='bg-[#010411] text-[#ffff] font-[Cursive] font-bold text-[20px] pl-10'>Tech I Use</h1>

          <div className='bg-[#010411] overflow-hidden carousel pt-6 pb-5'>
              <ul className='flex gap-5 animation-items-container pl-4 ml-[50px]'>
                {
                  stack.map(stocks => {
                    return (
                        <li key={stocks.id} className='scroll-list list-none flex items-center justify-center gap-3 h-12 pl-3 pr-3 shadow-lg/md rounded-[10px] bg-[#101441]/30 backdrop-blur(10) cursor-pointer'>
                          <img src={techImages[stocks.img]} className='w-6'/>
                          <span className='text-[#ffff] font-[Inder]'>{stocks.title}</span>
                        </li>
                    )
                  })
                }

                {
                  stack.map(stocks => {
                    return (
                        <li key={stocks.id} className='scroll-list list-none flex items-center justify-center gap-3 h-12 pl-3 pr-3 shadow-lg/md rounded-[10px] bg-[#101441]/30 backdrop-blur(10) cursor-pointer'>
                          <img src={techImages[stocks.img]} className='w-6'/>
                          <span className='text-[#ffff] font-[Inder]'>{stocks.title}</span>
                        </li>
                    )
                  })
                }
                
              </ul>
          </div>
      </div>

      {/* Project Preview */}

      <div>
        <Projectcom />
      </div>

      
    </div>
  )
};

export default App