import { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { getAllProducts } from '../../Redux/actions/productsAction'
const ViewProductAdminHook = () => {
    const dispatch=useDispatch()
    const [loading,setLoading]=useState(true)
    useEffect(()=>{
        const get=async()=>{
            await dispatch(getAllProducts(9))
            setLoading(false)
        }
        get()
    },[dispatch])
    const allProducts=useSelector(state=>state.allproducts.allProducts)
    let items=[];
    if(allProducts){
        if(allProducts.data){
            items=allProducts;
        }else{
            items=[]
        }
    }
    const onPress=async(page)=>{
        setLoading(true)
        await dispatch(getAllProducts(9,page));
        setLoading(false)
      }
    return[items,onPress,loading]
}

export default ViewProductAdminHook
