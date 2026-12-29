import { useState } from 'react';
import './styles/style.css'

function Tooltip({text}){
    text = "this is another tooltip";
    const [isHovered,setIsHovered] = useState(false);
    const tooltipTextContainer = isHovered ? "tooltip-text-container" : "";
    return(
      <>
         <div className="tooltip">
              <div 
               onMouseEnter={()=>setIsHovered(true)}
               onMouseLeave={()=>setIsHovered(false)}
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