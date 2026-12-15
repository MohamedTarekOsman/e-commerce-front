import { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { getAllProducts } from '../../Redux/actions/productsAction'
export default function ViewHomeProductsHook() {
    const dispatch=useDispatch()
    // the grid shows placeholders until the first answer, so the page never
    // flashes an empty shelf
    const [loading,setLoading]=useState(true)
    useEffect(()=>{
        const get=async()=>{
            await dispatch(getAllProducts())
            setLoading(false)
        }
        get()
    },[dispatch])
    const allProducts=useSelector(state=>state.allproducts.allProducts)
    let items=[];
    if(allProducts){
        if(allProducts.data){
            items=allProducts.data.slice(0,4);
        }else{
            items=[]
        }
    }

    return[items,loading]
}
