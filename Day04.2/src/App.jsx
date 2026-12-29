import { useEffect } from "react";
import { useState} from "react";
function App(){
  const[user ,setUser]=useState([]);
  const[count ,setCount]=useState(10)
  useEffect(()=>{
    async function github(){
    const response =await fetch(`https://api.github.com/users?per_page=${count}`);
    const data =await response.json();
    setUser(data);
    console.log(data);
    }
  // if(user.length==0)
  github();


},[count])


//[] or [count ,arr]->dependency array in useeffect Hook use Effect Hook ek hi baar chalta h
  return (
  <>
  <h1>Github User Profile:</h1>
  <input type="number" value={count} style={{fontSize:"40px",padding:"10px"}} onChange={(e)=>setCount(e.target.value)}></input>
  <div>
    {
      user.map((u)=><img src={u.avatar_url} height={"150px"} width={"150px"}></img>)
    }
  </div>
  </>
  )
}



// import { useState, useEffect } from "react";

// function App() {
//   const [user, setUser] = useState([]);

//   async function github() {
//     const [response1, response2, response3, response4] =
//       await Promise.all([
//         fetch("https://api.github.com/users/sanjaykumaryadav91739-cpu"),
//         fetch("https://api.github.com/users/sanjaykumaryadav91739-cpu/followers?per_page=100"),
//         fetch("https://api.github.com/users/sanjaykumaryadav91739-cpu/following?per_page=100"),
//         fetch("https://api.github.com/users?per_page=100")
//       ]);

//     const myData = await response1.json();
//     const followers = await response2.json();
//     const following = await response3.json();
//     const randomUsers = await response4.json();

//     const data = [
//       myData,
//       ...followers,
//       ...following,
//       ...randomUsers
//     ];

//     // Remove duplicate users
//     const uniqueUsers = [
//       ...new Map(data.map(u => [u.id, u])).values()
//     ];

//     // Display maximum 100 users
//     setUser(uniqueUsers.slice(0, 100));

//     console.log(uniqueUsers);
//   }

//   useEffect(() => {
//     github();
//   }, []);

//   return (
//     <>
//       <h1>Github User Profile:</h1>
//       <h2>Total Profiles: {user.length}</h2>

//       <div>
//         {
//           user.map((u) => (
//             <img
//               key={u.id}
//               src={u.avatar_url}
//               height={"150px"}
//               width={"150px"}
//               alt={u.login}
//             />
//           ))
//         }
//       </div>
//     </>
//   );
// }

export default App;