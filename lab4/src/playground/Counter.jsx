import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  function handleClick() {
    setCount((c) => c + 1);
  }

  function handlePlusThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    console.log("after the three calls:", count);
  }

  function handleLater() {
    setTimeout(() => {
      setCount((c) => c + 1);
    }, 3000);
  }

  return (
    <div>
      <button onClick={handleClick}>Clicked {count} times</button>
      <button onClick={handlePlusThree}>+3</button>
      <button onClick={handleLater}>Later</button>
    </div>
  );
}

export default Counter;
