import React from 'react'
import projectdata from '../assets/data/hero.json'
import { filmreviewcard, profile, MiniMarket } from '../hook/connectproject.js'

const projectImg = { filmreviewcard, profile, MiniMarket }

const project = () => {
    return (
        <div className='h-[103vh] bg-[#010411] pt-10'>
            <h1 className='text-[#ffff]/50 flex justify-start pl-10 items-center font-[Cursive] font-bold text-[30px] bg-gradient-to-b from-[#CBA5FF] via-[#B27BFF] to-[#6FA8FF] bg-clip-text text-transparent'>Project</h1>

            <div className='h-[80vh] mt-5'>
                <ul className='flex gap-7 justify-center items-center'>
                    {projectdata.map(element => {
                        return (
                            <li className='project-card text-[#ffff] bg-[#030b1e]/30 overflow-hidden h-125 rounded-[20px] backdrop-blur(10px) shadow-lg/30 shadow-white/10 border border-[#503d8b] hover:scale-[1.1] transition' key={element.id}>

                                <img src={projectImg[element.img]} className='w-100'/>

                                <div className='mt-5'>
                                    <div className='flex items-center justify-between pr-4'>
                                        <p className='font-[inter] font-bold text-[20px] pl-5'>{element.title}</p>
                                        <span className='bg-[#16153b] rounded-[30px] pl-3 pr-3 pt-1 pb-1 font-[inter] text-[13px]'>{element.app}</span>
                                    </div>
                                    <p className='text-[13px] w-80 pl-5 mt-3 text-[#fff]/50'>{element.desc}</p>
                                    
                                    <ul className='flex pl-5 items-center w-100 gap-3 mt-7 flex-wrap'>
                                        {element.tech.map(language => {

                                            const techColors = {
                                                HTML: "bg-[#301517] text-[#FF7B42]",
                                                CSS: "bg-[#10294D] text-[#4AA3FF]",
                                                JavaScript: "bg-[#353013] text-[#FFD84D]",
                                                PHP: "bg-[#2B1A4B] text-[#C084FC]",
                                                JSON: "bg-[#24351B] text-[#A3E635]",
                                                SQL: "bg-[#132B53] text-[#5FA8FF]",
                                                TailwindCss: "bg-[#032030] text-[#a1fdfc]",
                                                React: "bg-[#03183f] text-[#a1fdfc]",
                                                Vite: "bg-[#1b153c] text-[#ca85df]",
                                                Node: "bg-[#1B3523] text-[#68D391]"
                                            };

                                            return (
                                                <li className={`px-3 py-1 rounded-lg text-[13px] font-[Inder] ${techColors[language] || "bg-[#101441]/30 text-white border border-white/10"}`}>{language}</li>
                                            )
                                        })}
                                    </ul>

                                    <button className='border border-[#503d8b] pt-1 pb-1 pl-3 pr-3 text-[13px] rounded-[5px] text-[#503d8b] font-[Inder] ml-5 mt-5'>{element.process}</button>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </div>

            <div className='flex justify-center items-center bg-[#010411]'>
                <button className='border border-[#503d8b] mt-10 pl-15 pr-15 pt-2 pb-2 text-[#503d8b] rounded-[30px]'>View All Project</button>
            </div>
        </div>
    )
}

export default project