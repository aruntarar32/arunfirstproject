

function Students(getdata)
{
   
    return(

        <>
            
        <div className="container">
        
            <div style={{ backgroundColor: "#ebebeb", color:"#516cf9", marginBottom:"40px", marginTop:"40px", padding:"20px", fontSize:"12px" }}>   
            <h3>This is function components</h3>
                <h5>Name: {getdata.name}</h5>
                <h5>Email: {getdata.email}</h5>
                <h5>Mobile: {getdata.details.Mobile}</h5>
                <h5>Address: {getdata.details.address}</h5>
                <h5>Pincode: {getdata.details.Pin}</h5>
            </div>
            </div>
        </>
    )
    

}


export default Students;