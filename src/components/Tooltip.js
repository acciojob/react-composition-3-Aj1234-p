import { useState } from 'react';
import './styles/style.css'

function Tooltip({text,children}){
    text = "this is another tooltip";
    const [isHovered,setIsHovered] = useState(false);
    return(
      <>
         <div className="tooltip">
              <div 
               onMouseEnter={()=>setIsHovered(true)}
               onMouseLeave={()=>setIsHovered(false)}
              >
                {children}
                {isHovered && <p className="tooltiptext">{text}</p>}
              </div>  
              <h2  className='tooltip-heading'>Hover over me to see another tooltip</h2>
              <div className="tooltip-line"></div>
         </div>
      </>
    )
}
export default Tooltip;