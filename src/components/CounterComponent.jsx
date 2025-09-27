import { useState } from 'react'
import './CounterComponent.css'
import CounterButtonComponent from './CounterButtonComponent';
export default function CounterComponent(){
    const [totalCount, setCount] = useState(0);
    const calculateCountFunc = (num) => {
        if((totalCount+num)<0){
            alert("Total Count cannot be less than zero");
            return;
        }
        setCount(prev => prev+num);
    }
    //const decrementFunc = (num) => setCount(totalCount-num)
    

    return (
        <>
        <div className='count'>{totalCount}</div>
        <CounterButtonComponent calculateCountFunc={calculateCountFunc}></CounterButtonComponent>
        <CounterButtonComponent num={2} calculateCountFunc={calculateCountFunc}></CounterButtonComponent>
        <CounterButtonComponent num={5} calculateCountFunc={calculateCountFunc}></CounterButtonComponent>
        </>
    )
}
