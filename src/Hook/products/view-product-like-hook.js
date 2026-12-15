import { useEffect, useState } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { getProductLike } from '../../Redux/actions/productsAction'


const ViewProductLikeHook = (id) => {
    
    const [productsLike,setProductsLike]=useState([]);
    const [loading,setLoading]=useState(true);
    const dispatch=useDispatch()
    useEffect(()=>{
        const get=async()=>{
            if(id) await dispatch(getProductLike(id))
            setLoading(false)
        }
        get()
    },[dispatch, id])

    const productLike=useSelector(state => state.allproducts.productLike)
    useEffect(()=>{
        if(productLike){
            setProductsLike(productLike)
        }
},[productLike])
    return [productsLike, loading]
}

export default ViewProductLikeHook
