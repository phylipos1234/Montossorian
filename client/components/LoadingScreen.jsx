import React from 'react'
import { BlinkBlur } from 'react-loading-indicators';

function LoadingScreen() {
    return (
        <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-pulse text-2xl text-gray-400">Loading ...</div>
      </div>
    );
}

export default LoadingScreen