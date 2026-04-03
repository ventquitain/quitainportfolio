import React from 'react'
import profilePic from '../assets/profile.jpg'

const Home = () => {
    return (
        <div id="home" className="intro">
            <div className="home">

                
                <div className="text">
                    <h1 className="name">
                        Hi, I'm Rhay Vent Quitain
                    </h1>

                    <h2 className="title">
                        BSIT Student
                    </h2>

                    <p className="description">
                       I'm a student developer passionate about building modern and responsive web applications. 
                       I focus on creating clean, intuitive interfaces and delivering a smooth user experience.
                    </p>
                </div>

                
                <div className="image">
                    <img 
                        src={profilePic} 
                        alt="Profile" 
                        className="profilepic"
                    />
                </div>

            </div>
        </div>
    )
}

export default Home