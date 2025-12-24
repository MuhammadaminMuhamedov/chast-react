import React from 'react'
import "./Desserts.css"
import img from "../assets/Mealsd1.png"
import img2 from "../assets/Mealsd2.png"
import img3 from "../assets/Mealsd3.png"
import img4 from "../assets/Mealsd4.png"
import img5 from "../assets/Mealsd5.png"


const Desserts = () => {
    return (
        <div>
            <h1 className='text1'>Desserts</h1>
            <div className="ota">
                <div className="card">
                    <img src={img} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
                <div className="card">
                    <img src={img2} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
                <div className="card">
                    <img src={img3} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
                <div className="card">
                    <img src={img4} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
                <div className="card">
                    <img src={img5} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
            </div>
        </div>
    )
}

export default Desserts
