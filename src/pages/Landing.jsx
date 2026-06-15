import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import LandingBoot from "../components/Cinematic/LandingBoot";


function Landing() {

  const navigate = useNavigate();

  const [startBoot, setStartBoot] = useState(false);


  // This function is called after 4 seconds
  function handleBootComplete() {

    console.log("Boot Completed");

    navigate("/upload");

  }


  // Show Boot Animation
  if (startBoot) {

    return (
      <LandingBoot 
        onComplete={handleBootComplete}
      />
    );

  }


  // Main Landing Page
  return (

    <div className="landing-container">


      {/* Background Effects */}
      <div className="stars"></div>

      <div className="red-glow"></div>


      {/* Energy Rings */}
      <div className="ring ring1"></div>

      <div className="ring ring2"></div>


      {/* Particles */}
      <div className="particles">

        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>

      </div>


      {/* Main Card */}
      <motion.div

        className="landing-content glass-panel"

        initial={{
          opacity: 0,
          y: 60
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 1.5
        }}

      >


        <motion.h1

          initial={{
            scale: 0.5,
            opacity: 0
          }}

          animate={{
            scale: 1,
            opacity: 1
          }}

          transition={{
            duration: 1.2
          }}

        >

          N

        </motion.h1>



        <motion.h2

          initial={{
            opacity: 0
          }}

          animate={{
            opacity: 1
          }}

          transition={{
            delay: 0.8,
            duration: 1
          }}

        >

          INSIGHT ENGINE

        </motion.h2>



        <motion.p

          initial={{
            opacity: 0
          }}

          animate={{
            opacity: 1
          }}

          transition={{
            delay: 1.3
          }}

        >

          Enter the AI-powered cinematic universe of Netflix data intelligence

        </motion.p>



        <motion.button

          className="enter-btn"

          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 40px #E50914"
          }}

          whileTap={{
            scale: 0.95
          }}

          onClick={() => setStartBoot(true)}

        >

          ENTER EXPERIENCE

        </motion.button>


      </motion.div>


    </div>

  );

}


export default Landing;