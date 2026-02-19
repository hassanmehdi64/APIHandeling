import { useEffect, useState } from "react";

let url = "https://jsonplaceholder.typicode.com/todos";

const FetchData = () => {
  let [data, setData] = useState([]);
  let [loading, setLoading] = useState(null);
  let [error, setError] = useState("");

 
  useEffect(()=>{
    let controller = new AbortController;

    (async()=>{
      try {
        setLoading(true)
        setError("")

        let res = await fetch(url)
       if (!res.ok) {
        throw new Error(`Request Failed, ${res.status}`);
       }

       let resData = await res.json()
        setData(resData)

        
      } catch (err) {
         setError(err.message || "Something went wrong");
      }finally{
        setLoading(false)
      }
    })()

    return ()=> controller.abort()

  }, [])


  return(
    <div>
      {error&& <h3>No data Loaded</h3>}
      {loading&& <h3>Loading......</h3>}
{data.map((value, index) => (
<ul key={index}>
  <li> {index} { value.title} </li>
  
</ul>
))}

    </div>
  )
};

export default FetchData;
