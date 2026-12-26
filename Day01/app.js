// const element=document.createElement('h1');
// element.textContent="Hello Sanjay #How are you?";
// element.id="first";
// element.className="second";
// element.style.backgroundColor="pink";
// element.style.fontSize="80px";
// element.style.color="black";

// const { createElement } = require("react");

// const { createElement } = require("react"); // Corrected


// const element2=document.createElement('h2');
// element2.textContent="Sab sahi chal raha bhai";
// element2.id="third";
// element2.className="second";
// element2.style.backgroundColor="yellow";
// element2.style.fontSize="80px";
// element2.style.color="green";

const React={
    createElement:function(tag,attributes,...children){
        return{
            type:tag,
            props:{
                ...attributes,
                children
            }
        }
    }

}

const ReactDOM={
    render: function(reactElement,parent){
        const element=document.createElement(reactElement.type);
        for(const key in reactElement.props){
            if(key=="style"){
                Object.assign(element.style,reactElement.props.style);
            }
            else if(key=="children"){
                for(const child of reactElement.props.children){
                    if(typeof child=="object"){
                        ReactDOM.render(child,element);
                    }else{
                        element.append(child);
                    }
                }

            }else{
                element[key]=reactElement.props[key];
            }
        }
        parent.append(element);
    }
}





// const React ={
//              createElement:function(tag,attributes,children){
//              const element=document.createElement(tag);
//              element.textContent=children;
//              // element.id=attributes.id;
//              // element.className=attributes.className;

//             for(const key in attributes){
//                 if(key=="style"){
//                      Object.assign(element.style,attributes.style);
//                 }else{
//                      element[key]=attributes[key];
//             }
//         }
//         return element;
//     }
// }

// const ReactDom={
//     render:function(child,parent){
//         parent.append(child);
//     }
// }

const element=React.createElement('h1',{ id:"first",className:"second",style:{backgroundColor:"pink",fontSize:"100px",color:"green"}},"Hello Sanjay!🥰❤️");

const element2=React.createElement('h1',{ id:"third",className:"second",style:{backgroundColor:"pink",fontSize:"100px",color:"red"}},"Sab sahi h bhai kya chaal raha h 🥰❤️");

const div=React.createElement('div',null,element,element2);

const root=document.getElementById("root");

// root.append(element);
// root.append(element2)

//ReactDom.render(element,root);
//ReactDom.render(element2,root);

ReactDOM.render(div,root);