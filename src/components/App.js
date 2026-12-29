import './styles/style.css';
import Tooltip from './Tooltip.jsx';
function App(){
   return (
      <>
        <div className="container">
          <div className="tooltip">
            <p className="tooltiptext">{text}</p>
          </div>
           <div className="line"></div>
        </div>
        <Tooltip text = "This is another tooltip">
          <button>Hover over me</button>
        </Tooltip>
      </>
   )
}

export default App;