import { motion } from "framer-motion";
import { useEffect } from "react";


function LandingBoot({ onComplete }) {


  // After animation ends, move to Upload page
  useEffect(() => {

    const timer = setTimeout(() => {

      onComplete();

    }, 4000);


    return () => clearTimeout(timer);

  }, []);


  return (

    <div className="boot-container">


      {/* Background glow */}
      <div className="boot-glow"></div>


      {/* Netflix N Animation */}
      <motion.h1

        className="boot-logo"


        initial={{
          scale: 0,
          opacity: 0,
          rotateY: 180
        }}


        animate={{
          scale: 1,
          opacity: 1,
          rotateY: 0
        }}


        transition={{
          duration: 1.5,
          type: "spring"
        }}

      >

        N

      </motion.h1>



      {/* Loading Text */}
      <motion.p

        className="boot-text"


        initial={{
          opacity: 0
        }}


        animate={{
          opacity: [0, 1, 0.5, 1]
        }}


        transition={{
          duration: 2,
          repeat: Infinity
        }}

      >

        Initializing Netflix AI Engine...

      </motion.p>



      {/* Loading Bar */}
      <div className="loading-bar">

        <motion.div

          className="loading-progress"


          initial={{
            width: "0%"
          }}


          animate={{
            width: "100%"
          }}


          transition={{
            duration: 4
          }}

        />

      </div>


    </div>

  );

}


export default LandingBoot;