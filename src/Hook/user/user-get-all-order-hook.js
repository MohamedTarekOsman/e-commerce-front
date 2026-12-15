/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { getAllOrders } from '../../Redux/actions/ordersAction';

const UserGetAllOrderHook = (sessionId) => {

    const [loading, setLoading] = useState(true);
    const [results, setResult] = useState(0);
    const [paginate, setPaginate] = useState({});
    const [orderData, setOrderData] = useState([]);
    const [failed, setFailed] = useState(false);
    const dispatch = useDispatch()

    const user = JSON.parse(localStorage.getItem('user'))
    let userName = ''
    if (user != null)
        userName = user.name

    // read the answer straight from the request instead of copying it out of the
    // store on a loading flag: the flag and the store update land in the same
    // tick, and reading the store at that moment could catch the empty list from
    // before the request, which is what left this page showing "no orders" until
    // a reload.
    const get = async (page) => {
        setLoading(true)
        setFailed(false)
        const res = await dispatch(getAllOrders(page || 1, 5))
        if (res && Array.isArray(res.data)) {
            setOrderData(res.data)
            setResult(res.results || res.data.length)
            setPaginate(res.paginationResult || {})
        } else {
            setFailed(true)
        }
        setLoading(false)
        return res
    }

    // a card payment returns here with session_id, and the order itself is
    // written by the payment webhook a moment later, so ask a few times before
    // saying anything about it
    useEffect(() => {
        let cancelled = false
        const run = async () => {
            const tries = sessionId ? 3 : 1
            for (let i = 0; i < tries; i++) {
                if (cancelled) return
                await get(1)
                if (cancelled) return
                if (i < tries - 1) await new Promise((done) => setTimeout(done, 2500))
            }
        }
        run()
        return () => { cancelled = true }
    }, [sessionId])

    const onPress = async (page) => {
        await get(page)
    }

    return [userName, results, paginate, orderData, onPress, loading, failed, get]
}

export default UserGetAllOrderHook
