import React from 'react'
import "./Meals.css"
import img from "../assets/Meals.png"
import img2 from "../assets/Meals2.png"
import img1 from "../assets/Meals1.png"
import img4 from "../assets/Meals4.png"
import img5 from "../assets/Meals5.png"


const Meals = () => {
    return (
        <div>
            <h1 className='text1'>Meals</h1>
            <div className="ota">
                <div className="card">
                    <img src={img1} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
                <div className="card">
                    <img src={img2} className="mealimg" />
                    <h1 className='mealh1'>Nordique</h1>
                    <p className='mealp'>Price: 54$</p>
                </div>
                <div className="card">
                    <img src={img} className="mealimg" />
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

export default Meals

