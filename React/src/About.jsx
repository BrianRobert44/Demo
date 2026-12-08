import { useEffect , useState } from "react";

function About(props){

    const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Clicked")
  },[count]);
    return(
        <>
        <h1>{props.name}</h1>
        <h1>I've rendered {count} times!</h1>;
        <h1>This is About Page</h1>
        <div>
      <p>Current Count: {count}</p>
      
     
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
    </>
    )
}
export default About