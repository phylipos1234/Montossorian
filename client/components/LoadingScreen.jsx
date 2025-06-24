import React from 'react'
import { BlinkBlur } from 'react-loading-indicators';

function LoadingScreen() {
    return (
        <div className=" w-full h-screen  bg-white bg-opacity-5 flex items-center justify-center z-50">
            <BlinkBlur color="#5a6585" size="large" text="" textColor="" />
            {/* <div className="loader w-16 h-16 border-4 border-gray-200 rounded-full border-t-blue-500 animate-spin"></div> */}
        </div>
    );
}

export default LoadingScreen