//const element=<h1>Hello Sanjay</h1>
// const element2=<div>I am the best</div>
// const element3=<div>
//     <h1>Hello Sanjay</h1>
//     <div>I am the best</div>
// </div>


//React component:function
//array string ,number :inko ye display kra deta h but object ko nhi karata h 
// true flase null:isme error nhi dega pr kuch display nhi karayega
//object :Error dega
// function app(){
//     let a=10;
//     let b=34;
//     let c=a+b;
//     const isLoggedIn=false;
//  //   return <h1>Hello Sanjay {c}</h1>;
//     //return <h1>Hello Sanjay {<h2>I am good</h2>}</h1>;
//     return <h1>Hello Sanjay {isLoggedIn ? <h2>Log Out</h2>:<h2>Log In</h2>}</h1>;
// }

function Hello(props){
    return (<>
    <h1>I amt the best </h1>
    <h2>Aur bhai kaise ho</h2>
    <h3>Hello {props.name} and your age: is {props.age}</h3>
    <h4>{props.children}</h4>
    </>)
}

// const element=<Hello/>
// const element2=<Helo ji/>

//const element=Hello({name:"Sanjay",age:"20"});

const element=<Hello name="Sanjay" age={20}>Kya haal </Hello>
console.log(element);
//props


const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(element);