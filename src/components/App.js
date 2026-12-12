import './styles/style.css';
import Tooltip from './Tooltip.jsx';
function App(){
   const text = "This is another tooltip";
   return (
      <>
        <div className="container">
          <div className="tooltip">
            <p className="tooltiptext">This is a tooltip</p>
          </div>
           <h2>Hover over me</h2>
           <div className="line"></div>
        </div>
        <Tooltip text={text}></Tooltip>
      </>
   )
}

export default App;