import React, { useState, useEffect, useRef } from 'react';
import "../App.css";

const StopWatch = () => {
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [millisec, setMillisec] = useState(0);
    const [flags, setFlags] = useState([]);
    const intervalRef = useRef(null);
    const [resume,setResume] = useState(false);
    const [start, setStart] = useState(false);
    const [flag, setFlag] = useState(false);

    useEffect(() => {
        return () => {
            clearInterval(intervalRef.current);
        };
    }, []);

    const handleStart = () => {
        if (intervalRef.current) return; // Prevent multiple intervals
        setStart(true);
        setFlag(true);
        intervalRef.current = setInterval(() => {

            setMillisec(milli=>{
                if(milli == 99){
                    setSeconds(sec => {
                        if (sec === 59) {
                            setMinutes(m => {
                                if (m === 59) {
                                    setHours(h => h + 1);
                                    return 0;
                                }
                                return m + 1;
                            });
                            return 0;
                        }
                        return sec + 1;
                    });
                    return 0;
                }
                return milli+1;
            });
            
        }, 10);
    };

    const handleStop = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setResume(true);
        setFlag(false);
    };

    const handleReset = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        setMillisec(0);
        setFlags([]);
        setResume(false);
        setStart(false);
        setFlag(false);
    };

    const handleResume = () => {
        setResume(false);
        handleStart();
    }

    const handleFlag = () => {
        const currentTime = formatTime();
        setFlags([...flags, currentTime]);
    };

    const formatTime = () => {
        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}:${padZero(millisec)}`;
    };

    const padZero = (num,flag) => {
        return num < 10 ? `0${num}` : num;
    };

    return (
        <>
        <div className="stop-watch-container">
            <div className="options">
                <button onClick={handleStart}>Start</button>
                {start ? <button onClick={handleStop}>Stop</button> :null}
                {start ? <button onClick={handleReset}>Reset</button> :null}
                {flag ? <button onClick={handleFlag}>Lap</button> : null}
                {resume ? <button onClick={handleResume}>Resume</button> : null}
            </div>
            <span>{formatTime()}</span>
        </div>

        <div className="flags">
            {flags.map((flag, index) => (
                <ul key={index} className="flag">
                    <li>{flag}</li>
                </ul>
            ))}
        </div>
        </>
    );
};

export default StopWatch;
