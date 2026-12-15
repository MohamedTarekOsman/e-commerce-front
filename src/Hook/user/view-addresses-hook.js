/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getAllUserAddress } from '../../Redux/actions/userAddressesAction';

const ViewAddressesHook = () => {
    const disptach = useDispatch()
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const get = async () => {
            await disptach(getAllUserAddress());
            setLoading(false)
        }
        get();
    }, [])

    const res = useSelector(state => state.userAddressesReducer.allAddresses)


    return [res, loading]
}

export default ViewAddressesHook
