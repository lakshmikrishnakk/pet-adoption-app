import React from 'react'
import { Link } from 'react-router-dom'

const NavigationBar = () => {
    return (
        <div>
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#">PETADOPTION</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div class="navbar-nav">
                            <Link class="nav-link active" aria-current="page" to="/">AddPet</Link>
                            <Link class="nav-link" to="/de">DeletePet</Link>
                            <Link class="nav-link" to="/se">SearchPet</Link>
                            <Link class="nav-link" to="/vi">ViewAllPets</Link>
                           
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default NavigationBar