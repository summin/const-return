import React, { useEffect } from 'react';

export default ({ ...props }) => {

    function getRandomInt(max) {
        return Math.floor(Math.random() * Math.floor(max));
    }

    let sideRand = getRandomInt(4)
    let dRand = getRandomInt(7)
    let side1, side2, zoom;

    switch (sideRand) {
        case 0:
            side1 = "top"
            side2 = "left"
            zoom = "out"
            break
        case 1:
            side1 = "bottom"
            side2 = "left"
            zoom = "in"
            break
        case 2:
            side1 = "top"
            side2 = "right"
            zoom = "out"
            break
        case 3:
            side1 = "bottom"
            side2 = "right"
            zoom = "in"
            break
        default:
            console.log("side decision error")
            break;
    }

    useEffect(() => {
        let run;
        const animate = () => {
            const elem = document.getElementsByClassName('h ' + props.counter)[0]
            let b = 1, counter = 2;
            run = setInterval(() => {
                ++b
                counter = (counter * 2) / 1.9
                if (counter > 10000000) {
                    clearInterval(run)
                }
                if (dRand == 3) {
                    zoom = "in"
                    elem.style[side1] = counter / 300 + 'px'
                    elem.style[side2] = counter / 300 + 'px'
                }
                else {
                    elem.style[side1] = counter + 'px'
                    elem.style[side2] = counter + 'px'
                }

                let x;
                dRand == 3 ? x = 0.2 : x = 3
                if (zoom == "in")
                    elem.style.fontSize = b / x + 100 + '%'
                if (zoom == "out")
                    elem.style.fontSize = -b / x + 100 + '%'
            }, (Math.random() + 1) * 10)
        }
        props.animate <= 1 && props.animated ? animate() : null;
        return () => {
            clearInterval(run)
            const elem = document.getElementsByClassName('h ' + props.counter)[0]
            if (elem) elem.style.zIndex = -10
        };
    }, [props.animate, props.animated])
    return (

        <span
            className={"h hero-letter " + props.counter }
            key={"heroLetter" + props.word + props.counter}>
            {props.letter}
        </span>
    )
}