
import { useState } from "react";

const EventsComponent = () => {
  const a = 10;
  const b = 5;
  let [result, setResult] = useState(undefined);

  const handleMyEvent = (e) => {
    console.log('Event triggered', e);
  }

  const renderSnippet = () => {
    return <h1>Snippet inserted!</h1>
  }

  const getSum = (a, b) => {
    setResult(a + b);
    console.log(result);
    return result;
  }
  
  return (
    <div>
      <div>
        <button onClick={handleMyEvent}>Click me</button>
      </div>
      <div>
        <button onClick={()=>console.log("Arrow")}>Click me</button>
      </div>
      {renderSnippet()}
      <div>
        <span>Value of  A + B = {a} + {b}</span>
        <button onClick={()=>getSum(a, b)}> Sum </button>
        <p>Resultado: {result}</p>
      </div>
    </div>
  )
}

export default EventsComponent