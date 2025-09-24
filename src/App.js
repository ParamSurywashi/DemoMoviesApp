
import { useEffect, useState } from 'react';
import "./App.css";
import Card from './Components/Card';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(()=>{
    fetch("https://api.themoviedb.org/3/discover/movie?api_key=f7c839883fc085f9357c84ea65a753d0")
    .then((res)=> res.json())
    .then((d)=>{
      setData(d.results);
      setLoading(false);
    })
    .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  },[]
  );

  return (
    <div className="App">
      <h1>Movies App</h1>
      <div className="container">
        {
          loading ? (<p>Loading....</p>) :
          (data.map((item)=>{
            return <Card key={item.id} data = {item} />
          }))
      }
      </div>
    </div>
  );
}

export default App;
