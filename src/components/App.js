import Tooltip from './Tooltip';

function App() {
  return (
    <div className="container">
      <Tooltip text="This is a heading tooltip">
        <h2>Hover over this heading</h2>
      </Tooltip>

      <br />

      <Tooltip text="This is a paragraph tooltip">
        <p>Hover over this paragraph</p>
      </Tooltip>

      <br />

      <Tooltip text="This is an inline text tooltip">
        <span>Hover over this text</span>
      </Tooltip>
    </div>
  );
}

export default App;