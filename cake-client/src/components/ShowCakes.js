import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { showCakesThunk } from "../slices/myCakeSlice"

export default function ShowCakes() {
    
    const myCakes = useSelector((state) => state.cakeStore.cakeData)
    const myCakeMessage = useSelector((state) => state.cakeStore.message )

    
    const myCakeDespatch = useDispatch()
    //console.log (myCakes)

    useEffect(()=> {
        myCakeDespatch(showCakesThunk())
    },[])
    
    
    let sno = 0
    return (
        <>
            <p>{myCakeMessage}</p>
            <table border="1">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Image</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        myCakes.map((cake) => {
                            sno++
                            return (
                                <>
                                    <tr>
                                        <td>{sno}</td>
                                        <td>{cake.cakeCode}</td>
                                        <td>{cake.cakeName}</td>
                                        <td>{cake.cakePrice}</td>
                                        <td><img src={cake.cakeImage} style={{height : "60px"}} /></td>
                                    </tr>
                                </>
                            )
                        })
                        
                    }

                </tbody>
            </table>
        </>
    )
}