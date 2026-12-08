import { useState } from 'react';
import Nav from './Navbar'

 function Home() {
  const [name, setName] = useState("");

    const form =(e)=>{
     setName(e.target.value)
     console.log(e.target.value)
    }

  return (
    <section>
    <div>
      <input
        type="text"
        value={name}
        onChange={form}
        placeholder="Enter your name"
      />
      
      <h3>Your Name: {name}</h3>
    </div>

    </section>
  );
}

export default Home;