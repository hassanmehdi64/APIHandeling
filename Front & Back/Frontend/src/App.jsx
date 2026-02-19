import { useEffect, useState } from "react";
import "./App.css";
// import axios from 'axios'
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
const controller = new AbortController()

    ;(async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await axios.get("/api/products?search=" + search,{signal: controller.signal});
        console.log(response.data);
        setProducts(response.data);
      } catch (error) {
        if (axios.isCancel(error)) {
          console.log("Request Canceled", error.messgae);
          
        }
        setError(true);
      } finally {
        setLoading(false);
      }

      //cleanup
      return ()=>{
        controller.abort()
      }
    })();
  }, [search]);

  // const[products, error, loading] = useReqQuery('/api/producjts')

  // if (error) {
  //   return <h2>something went Wrong</h2>
  // }

  //   if (loading) {
  //   return <h2>Loading....</h2>
  // }

  return (
    <div>
      <h1>API Handeling</h1>
      <input type="text"  placeholder="search"
      value={search} onChange={(e)=>setSearch(e.target.value)}/>
      {loading && <h3>Loading ...</h3>}
      {error && <h2>Something went Wrong</h2>}
      <h2>Number of Products are: {products.length}</h2>
    </div>
  );
}

export default App;

// const useReqQuery = (urlPath)=>{

//   return [products, error, loading];

// }
