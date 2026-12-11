import { useState } from 'react';
import '../styles/App.css';

function Tooltip({text}){
    const [isHovered,setIsHovered] = useState(false);
    const tooltipTextContainer = isHovered ? "tooltip-text-container" : "";
    return(
      <>
         <div className="container">
              <div 
               onMouseEnter={()=>setIsHovered(true)}
               onMouseLeave={()=>setIsHovered(false)}
               className='tooltip'
              >
                {  
                  isHovered &&
                  <p className="tooltiptext">{text}</p>
                }
              </div>  
              <h2  className='tooltip-heading'>Hover over me to see another tooltip</h2>
              <div className="tooltip-line"></div>
         </div>
      </>
    )
}
export default Tooltip;