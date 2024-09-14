import React from "react";
import ClassComponentConstructor from './ClassComponentConstructor';

export default class useconstructor extends React.Component{

    

     constructor(){
        super();
        this.state={
            name:"Mohan Dubey"
        }
    }

    

    render(){
        return(
            <div className="container">
                <br/>
                <hr/>
                <ClassComponentConstructor name={this.state.name}/>
                <button className="btn btn-outline-danger " onClick={()=>this.setState({name:"Vinod Sakrey"})}>Change Name</button>
                <br/>
                <hr/>
                
            </div>
        )
    }
}