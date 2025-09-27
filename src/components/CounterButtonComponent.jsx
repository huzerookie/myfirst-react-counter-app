import './CounterComponent.css'
import PropTypes from 'prop-types';


export default function CounterButtonComponent({num=1, calculateCountFunc}){
    
    return (
        <div>            
            <div className="countButton">
               <div className='buttonContainer'><button onClick={()=>calculateCountFunc(num)}>+{num}</button>
               <button onClick={()=>calculateCountFunc(-num)}>-{num}</button>
                </div></div>
        </div>
    )
}

CounterButtonComponent.propTypes={
    num:PropTypes.number,
    calculateCountFunc: PropTypes.func.isRequired
};