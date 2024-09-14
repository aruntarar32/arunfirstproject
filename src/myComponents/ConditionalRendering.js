import {useState} from 'react'


function ConditionalRending(){

    const [loggedIn, setLoggedIn]=useState(true);


    // Example 1 

    // if(loggedIn){
    //     return(
    //         <>
    //         <h4>This is print "true condition"</h4>
    //         </>
    //     )   
    // }

    // else
    // {
    //     return(
    //         <>
    //         <h4>This is print "false contion" </h4>
    //         </>
    //     )
    // }
       




// Example 2 

// return (
//     <>
//       {loggedIn==1? (
//         <h4>This is printed in the first condtion</h4>
//       ) :loggedIn==2? (
//         <h4>This is printed in the section condtion</h4>

//       ):loggedIn==3? (<h4>This is printed in third condtion</h4>

//       ):(<h4>This is printed other condition</h4>)}
//     </>
//   );



// Example 3 
return (
    <>
      {loggedIn ? (
        <h4>This is printed in the true condition </h4>
      ) : (
        <h4>This is printed in the false condition </h4>
      )}
    </>
  );




}

export default ConditionalRending;