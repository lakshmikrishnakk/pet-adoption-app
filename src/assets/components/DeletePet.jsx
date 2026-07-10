import React from 'react'
import NavigationBar from './NavigationBar'

const DeletePet = () => {
  return (
    <div>
        <NavigationBar/>
<div className="container">
    <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12"></div>
        <div className="row g-3">
            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Pet id</label>
                <input type="text" className="form-control" />
            </div>
            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                 <button className="btn btn-dark">DELETE</button>
            </div>
        </div>
    </div>
</div>



    </div>
  )
}

export default DeletePet