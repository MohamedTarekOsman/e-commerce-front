/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {  getOneProduct } from '../../Redux/actions/productsAction'
import avatar from '../../images/avatar.png'

const ViewProductDetailsHook = (id) => {
    const dispatch=useDispatch()
    const oneProduct=useSelector(state=>state.allproducts.oneProduct)
    const product=oneProduct?.data
    const loaded=product?._id===id
    const items=loaded ? product : {}
    const [failure,setFailure]=useState(null)
    const validId=/^[a-f0-9]{24}$/i.test(id)

    useEffect(()=>{
        if(!validId || loaded) return
        let active=true
        setFailure(null)
        const getProduct=async()=>{
            const res=await dispatch(getOneProduct(id))
            if(active && res?.data?._id!==id){
                setFailure({id, notFound:res?.status===404})
            }
        }
        getProduct()
        return ()=>{active=false}
    },[dispatch, id, validId, loaded])

    const failed=!loaded && failure?.id===id
    const loading=validId && !loaded && !failed
    const notFound=!validId || (failed && failure.notFound)
    const loadError=failed && !notFound
    const category=items.category?.name || ''
    const categoryId=items.category?._id || ''
    const brand=items.brand?.name || ''
    const colors=items.colors || []
    const description=items.description || ''
    const price=items.price ?? ''

    //view image gallary
    let images=[]
    if(items.images && items.images.length>0){
        images=items.images.map((img)=>{return{original:img}})
    }else if(items.imageCover){
        // A product with no gallery images still has a cover: show it instead
        // of an empty gallery.
        images=[{original:items.imageCover}]
    }else{
        images=[{original:avatar}]
    }


    return[images,items,category,brand,colors,description,price,categoryId,loading,notFound,loadError]
}

export default ViewProductDetailsHook
