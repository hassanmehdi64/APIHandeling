import React, { useEffect, useState } from "react";

const UsersApI = () => {
  let url = "https://jsonplaceholder.typicode.com/users";
  const [data, setData] = useState([]);

  useEffect(() => {
  fetch(url)
      .then((res) => res.json())
      .then((data) => setData(data))
      .then((err) => console.log(`No Data found ${err}`));
  }, []);

  return (
    <div>
      <table>
        <tr>
          <th>id</th>
          <th>name</th>
          <th>address</th>
          <th>phone</th>
          <th>email</th>
          <th>company</th>
          <th>website</th>
        </tr>

        <tbody>
          {data.map((users, index)=>(
            <tr key={index}>
              <td>{users.id}</td>
              <td>{users.name}</td>
              <td>{users.address.city}</td>
              <td>{users.phone}</td>
              <td>{users.email}</td>
              <td>{users.company.name}</td>
              <td>{users.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersApI;
