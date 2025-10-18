import React from 'react'
import './intro.css'
import bg from '../../assets/sdg.png'
import { Link } from 'react-scroll';

function Intro() {
    return (
        <section id='intro'>
            <div className='introContainer'>
                <div className='introContent'>
                    <div className='introText'>
                        <div className='nameHeader'>
                            <span className='hello'>Hello,</span>
                            <span className='introName'>I'm Samuel Demilew</span>
                        </div>
                        <span className='introTitle'>Full Stack Developer</span>
                        <p className='introPara'>
                            As a recent Computer Science graduate (2025), I bring both frontend and backend development skills, 
                            with stronger expertise in backend technologies. My goal is to become a proficient Full Stack Developer, 
                            creating robust and scalable web applications with clean, efficient code.
                        </p>
                        <Link to="contact" smooth={true} duration={500}>
                            <button className='introBtn'>Contact Me</button>
                        </Link>
                    </div>
                    <div className='introImgContainer'>
                        <div className='imageFrame'>
                            <img src={bg} alt='Profile' className='introImg' />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Intro;