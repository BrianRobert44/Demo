
import axios from 'axios';
import { useState, useEffect } from 'react';


function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        'https://dummyjson.com/products'
      );

      setUsers(response.data.products);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {users.map((user) => (
        <h3 key={user.id}>{user.price}</h3>
      ))}
    </div>
  );
}

export default App;


