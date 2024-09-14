import React from "react";


export default class StudentName extends React.Component{

    render()
    {
        console.log(this.props)
        return(
            <div className="container">
                <h3>This is Class Component for get students data by props</h3>
                <h5>Students Name {this.props.name },  Email {this.props.email }</h5>
            </div>
           
        )
        
 
    }

}

