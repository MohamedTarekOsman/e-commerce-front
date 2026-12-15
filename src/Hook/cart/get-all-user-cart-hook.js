/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import 'react-toastify/dist/ReactToastify.css';
import { getAllUserCartItems } from '../../Redux/actions/cartAction';

const GetAllUserCartHook = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true)
    const [itemsNum, setItemsNum] = useState(0)
    const [cartItems, setCartItems] = useState([])
    const [couponNameRes, setCouponName] = useState('')
    const [totalCartPrice, setTotalCartPrice] = useState(0)
    const [totalCartPriceAfterDiscount, setTotalCartPriceAfterDiscount] = useState(0)
    const [cartID, setCartID] = useState('0')

    // read the answer straight from the request: copying it out of the store on
    // a loading flag can catch the empty cart from before the request, which is
    // what made the cart page say it was empty on a cold load
    const get = async () => {
        setLoading(true)
        const res = await dispatch(getAllUserCartItems())
        if (res && res.status === "success") {
            setItemsNum(res.nuberofCartItems)
            setCartItems(res.data.cartItems)
            setTotalCartPrice(res.data.totalCartPrice)
            setCartID(res.data._id)
            setCouponName(res.data.coupon ? res.data.coupon : '')
            setTotalCartPriceAfterDiscount(res.data.totalPriceAfterDiscount ? res.data.totalPriceAfterDiscount : '')
        } else {
            setCouponName('')
            setTotalCartPriceAfterDiscount('')
            setItemsNum(0)
            setCartItems([])
            setTotalCartPrice(0)
            setCartID('0')
        }
        setLoading(false)
        return res
    }

    useEffect(() => {
        get()
    }, [])

    const res = useSelector(state => state.cartReducer.getAllUserCart)

    return [itemsNum, cartItems, totalCartPrice, couponNameRes, totalCartPriceAfterDiscount, cartID, loading, get, res]
}

export default GetAllUserCartHook
