import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewAllPets = () => {
    const [data, changeData] = useState([])
    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json").then(
            (Response) => {
                changeData(Response.data)
            }
        ).catch()
    }
    useEffect(
        () => {
            fetchData()
        }, []
    )
    return (
        <div>
            <NavigationBar/>
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12"></div>
                    <div className="row g-3">
                       {data.map(
                        (Value,index) => {return( <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                            <div class="card">
                                <img src={Value.image} class="card-img-top" alt="..."/>
                                    <div class="card-body">
                                        <h5 class="card-title">{Value.petId}</h5>
                                        <p class="card-text">{Value.petName}</p>
                                        <p class="card-text">{Value.species}</p>
                                        <p class="card-text">{Value.breed}</p>
                                        <p class="card-text">{Value.age}</p>
                                        <p class="card-text">{Value.gender}</p>
                                        <p class="card-text">{Value.vaccinated}</p>
                                        <p class="card-text">{Value.adoptionFee}</p>
                                        <p class="card-text">{Value.description}</p>
                                        <a href="#" class="btn btn-primary">VIEW ALL</a>
                                    </div>
                            </div>
                        </div>)}
                       )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewAllPets