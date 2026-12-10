import React, { useRef } from 'react'
import './NameDraw.css'
import { letters } from '../data/letters'
import { animate, svg, stagger } from 'animejs'
const NameDraw = () => {
    const svgRef = useRef()
    const paths=svgRef.current.querySelectorAll('path')
    const handleClick=()=>{
        animate(svg.createDrawable(paths), {
            draw: ['0 0', '0 1', '1 1'],
            ease: 'inOutQuad',
            duration: 2000,
            delay: stagger(100),
        });
    }

    return (
        <section className='name-draw'>
            <button className='btn'>anime click</button>
            <svg ref={svgRef} className='name' viewBox='0 0 705 75'>
                {letters.map((d, i) => (
                    <path key={i} d={d} />
                ))}
            </svg>
        </section>
    )
}

export default NameDraw