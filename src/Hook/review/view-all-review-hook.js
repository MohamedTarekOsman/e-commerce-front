/* eslint-disable react-hooks/exhaustive-deps */


import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { allReviewProduct } from './../../Redux/actions/reviewAction';

const ViewAllReviewHook = (id) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);



    const allReview = useSelector((state) => state.reviewReducer.allReviewProduct)

    useEffect(() => {
        const get = async () => {
            await dispatch(allReviewProduct(id, 1, 5))
            setLoading(false)
        }
        get()
    }, [])

    const onPress = async (page) => {
        setLoading(true)
        await dispatch(allReviewProduct(id, page, 5))
        setLoading(false)
    }

    return [allReview, onPress, loading]
}

export default ViewAllReviewHook
