import react from 'react';
import Shuffle from '../Reactbits/Shuffle';
import ShinyText from '../Reactbits/ShinyText';

export const Home = () => {

    return (
        <div className='h-screen flex text-6xl flex-col justify-center items-center bg-black text-white'>
            {/* <h1 className='text-4xl font-bold text-center mt-20'>Welcome to IntelliMock</h1> */}
            {/* <Shuffle
                text="Welcome to IntelliMock"
                shuffleDirection="right"
                duration={0.35}
                animationMode="evenodd"
                shuffleTimes={1}
                ease="power3.out"
                stagger={0.03}
                threshold={0.1}
                triggerOnce={true}
                triggerOnHover={true}
                respectReducedMotion={true}
                /> */}

            <ShinyText 
                text="Welcome to IntelliMock" 
                disabled={false} 
                
                speed={3} 
                className='custom-class font-serif' 
                />

        </div>
    )
}