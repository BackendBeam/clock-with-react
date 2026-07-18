import { useState } from "react";
import Clock from "./Clock";

function App() {
  const [color, setColor] = useState("yellow");
  const [bgColor, setBgColor] = useState("black");

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "30px",
      }}
    >
      <h1>Clock with React</h1>

      <div style={{ marginBottom: "30px" }}>
        <label htmlFor="color">Text Color: </label>

        <select
          id="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          <option value="yellow">Yellow</option>
          <option value="white">White</option>
          <option value="pink">Pink</option>
          <option value="orange">Orange</option>
        </select>

        <br />
        <br />

        <label htmlFor="bgcolor">Background Color: </label>

        <select
          id="bgcolor"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        >
          <option value="black">Black</option>
          <option value="green">Green</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
        </select>
      </div>

      <Clock
        color={color}
        backgroundColor={bgColor}
      />
    </div>
  );
}

export default App;

  // function alertClick(){
  //   alert("Button clicked!")
  // }

  // const fruit = (name) => {
  //   alert(name + " is inside fruit!")
  // }
  //const [fruit, setFruit] = useState("Apple")
  // const handleFruit=()=>{
  //   setFruit("Banana")
  // }
  // const [display, setDisplay] = useState(false)
  // const [count, setCount] = useState(0)
  // const [student, setStudent] = useState()
  // //const [count, decrementCount] = useState(0)
  // return (
  //   <div>
  //     <h1>Welcome to the React Blog</h1>
  //     <button onClick={()=>setDisplay(!display)}>Toggle Display</button>
  //     {
  //       display?<h1>Sanket</h1>:null
  //     }
  //     <button onClick={()=>setCount(count+1)}>Increment</button>
  //     <button onClick={()=>setCount(count-1)}>Decrement</button>
      
  //     {
  //       count == 0? <h1>Value is Zero</h1>: count > 0? <h1>Positive value</h1>: <h1>Negative value</h1>
  //     }
  //     <User name= "Sanket" age={25}/>
      
  //     {student && <Student name={student} />}
  //     <button onClick={()=>setStudent("Sanket")}>Set Student Name</button>

  //     <Wrapper>
  //       <h1>Wrapped Content 1</h1>
  //     </Wrapper>
  //     <Wrapper>
  //       <h1 style={{color: "blue"}}>Wrapped Content 2</h1>
  //     </Wrapper>
  //     {/* <h1>{fruit}</h1>
  //     <button onClick={handleFruit}>Change Fruit Name</button>
  //     <Counter/> */}
  //     {/* <button onClick={() => fruit("Apple")}>Click Apple</button>
  //     <button onClick={() => fruit("Banana")}>Click Banana</button> */}
  //   </div>
  // )
  // const  [counter, setCounter] = useState(0)
  // const username = "John Doe"
  // return(
  //   <div>
  //     <h1>Welcome, {username}</h1>
  //     <UserComponent />
      
  //     <Profile />
  //     <Settings />
  //     <Dashboard />
  //     <img src={defaultIcon} alt="Default Icon" />
  //     <img src={reactIcon} alt="React Icon" />
  //     <Header />
      
  //     <h1>Counter value: {counter}</h1>
  //     <User />
  //     <button onClick={() => setCounter(counter + 1)}>Increment</button>
  //     <button onClick={() => setCounter(counter - 1)}>Decrement</button>
  //     <button onClick={() => setCounter(0)}>Reset</button>
  //     <button onClick={() => alert(`Current counter value: ${counter}`) }>Alert Counter</button>
  //   </div>
  // )
  //return createElement("div", {id: "rootDiv"}, "Hello, React! This is a React element created using createElement.");
  // const [inputValue, setInputValue] = useState("");
  // return(
  //   <div>
  //     <h1>Get Input Field Value</h1>
  //     <input type="text" onChange={(event)=>setInputValue(event.target.value)} value={inputValue} id="inputField" placeholder="Type something..." />
      
  //     <button onClick={()=>setInputValue("")}>Clear</button>
      
  //     {
  //       inputValue == ""?null:<Wrapper color="red"><h2>Input Value: {inputValue}</h2></Wrapper>
  //     }
      
      
  //   </div>)
  // }  
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  // const [gender, setGender] = useState("male");
  // const [city, setCity] = useState("delhi");
  // function handleClear(){
  //   setName("");
  //   setEmail("");
  //   setPassword("");
  // }
  // return(
  //   <div>
  //     <h1>Welcome to the React Blog</h1>
  //     <form action = "" method = "get">
  //       <label htmlFor="name">Name : </label>
  //       <input id="name" type="text" onChange={(event)=>setName(event.target.value)} value ={name} placeholder="Enter name" />
  //       <br/>
  //       <label htmlFor="email">Email : </label>
  //       <input id="email" type="text" onChange={(event)=>setEmail(event.target.value)} value ={email} placeholder="Enter email" />
  //       <br/>
  //       <label htmlFor="password">Password : </label>
  //       <input id="password" type="text" onChange={(event)=>setPassword(event.target.value)} value ={password} placeholder="Enter password" />
  //       <br/>
  //       <label htmlFor="gender">Gender : </label>
  //       <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value="male" checked={gender=='male'} id="male" /> <label htmlFor="male">Male</label>
  //       <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value="female" checked={gender=='female'} id="female" /> <label htmlFor="female">Female</label>
  //       <br/>
  //       <Skills />
  //       <br/>
  //       <p>Select City</p>
  //       <select onChange={(event)=>setCity(event.target.value)} defaultValue ={"delhi"} name="city" id="city">
  //         <option value="delhi">Delhi</option>
  //         <option value="mumbai">Mumbai</option>
  //         <option value="bangalore">Bangalore</option>
  //         <option value="kolkata">Kolkata</option>
  //       </select>
  //       <br/>
        
  //       <button type="submit">Submit</button>
  //       <button onClick={()=>handleClear}>Clear</button>
  //     </form>
  //     <h3>Name : {name}</h3>
  //     <h3>Email : {email}</h3>
  //     <h3>Password : {password}</h3>
  //     <h3>Selected Gneder: {gender}</h3> 
  //     <h3>Selected City: {city}</h3>
  //   </div>
  // )
  // const userData =[
  //   {
  //     id:1,
  //     name: "Sanket",
  //     age: 25,
  //     email: "sanket.nkl@gmail.com"

  //   },
  //   {
  //     id:2,
  //     name: "John",
  //     age: 30,
  //     email: "john@gmail.com"
  //   },
  //   {
  //     id:3,
  //     name: "Jane",
  //     age: 28,
  //     email: "jane@gmail.com"
  //   },
  //   {
  //     id:4,
  //     name: "Alice",
  //     age: 22,
  //     email: "alice@gmail.com"
  //   }
  // ]
  // return(
  //   <div>
  //     <h1>Welcome to the React Blog</h1>
  //     {/* {
  //       userData.map((user)=>(
  //         <User key={user.id} name={user.name} age={user.age} email={user.email}/>
  //       ))
  //     } */}
  //     <table border= "1 px solid black">
  //       <thead>
  //         <tr>
  //           <td>Id</td>
  //           <td>Name</td>
  //           <td>Email</td>
  //           <td>Age</td>
  //         </tr>
  //       </thead>
  //       <tbody>
  //         {/* {
  //           userData.map((user)=>(
  //             <tr key={user.id}>
  //               <td>{user.id}</td>
  //               <td>{user.name}</td>
  //               <td>{user.email}</td>
  //               <td>{user.age}</td>
  //             </tr>
  //           ))
  //         } */}
  //         {
  //           userData.map((user)=>(
  //             <User key={user.id} user={user}/>
  //           ))
  //         }
  //       </tbody>
  //     </table>
  //   </div>
  // )