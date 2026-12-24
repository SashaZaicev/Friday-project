import React from 'react'
import s from './preloader.module.css'



const Preloader = () => {

    return (
        <div className={s.preloader}>
            <progress aria-label="Loading" />
        </div>
    )
}

export default Preloader