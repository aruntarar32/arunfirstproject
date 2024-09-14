import React from "react";

export default class useconstructor extends React.Component{

    render()

    {

        return(
            <div className="container">
                <h3>props!</h3>
                <h5>This is Class Component with use constructor for change value</h5>
                <h5>Students Name {this.props.name}</h5>

                
            </div>
        )
    }
}