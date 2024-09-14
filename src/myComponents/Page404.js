

import {Link} from 'react-router-dom';
function Page404(){

    return(
        
        <>
            <div className="container">
            <h3>Error - 404</h3>
            <p>This url is not persent</p>
            <Link to="./">Go to home page </Link>
            
            </div>
        </>
    )

}

export default Page404