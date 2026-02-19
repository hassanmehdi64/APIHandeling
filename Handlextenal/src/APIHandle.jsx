import axios from "axios";
import React, { useEffect, useState } from "react";

const APIHandle = () => {
  const URL = "https://jsonplaceholder.typicode.com/posts";
  const req = qeruData(URL);

  if (req.error) return <h2>{req.error}</h2>;
  if (req.loading) return <h2>Loading....</h2>;

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">userId</th>
            <th scope="col">title</th>
            <th scope="col">body</th>
          </tr>
        </thead>

        <tbody>
          {req.data.map((user, index) => (
            <tr key={index}>
              <td>{user.userId}</td>
              <td>{user.title}</td>
              <td>{user.body}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default APIHandle;



const qeruData = (URL) => {

  let controller = new AbortController
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(URL, {signal: controller.signal,  timeout: 5000 }); 
        setData(res.data);
      } catch (err) {
  console.log(err);
  console.log("Message:", err.message);
        setError(err.message || "Request Failed");
      } finally {
        setLoading(false);
      }
    })();

    return ()=> controller.abort
  }, [URL]);

  return { data, loading, error };
};
