/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import notify from '../useNotifaction';
import { verifyPassword } from '../../Redux/actions/authAction';
import { useNavigate } from 'react-router-dom';
import { codeError } from './authError';

const VerifyPasswordHook = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [code, setCode] = useState('')
    const [loading, setLoading] = useState(false)


    const OnChangeCode = (e) => {
        setCode(e.target.value)
    }

    const onSubmit = async () => {
        if (loading) return
        if (code.trim() === "") {
            notify("من فضلك ادخل الكود", "warning")
            return
        }
        setLoading(true)
        await dispatch(verifyPassword({
            resetCode: code.trim()
        }))
        setLoading(false)
    }

    const res = useSelector(state => state.authReducer.verifyPassword)

    useEffect(() => {
        if (loading || !res || Array.isArray(res)) return
        if (res.status === "success") {
            notify("كود التفعيل صحيح", "success")
            setTimeout(() => {
                navigate("/user/reset-password")
            }, 1500);
        } else {
            notify(codeError(res), "error")
        }
    }, [loading])

    return [code, OnChangeCode, loading, onSubmit]
}

export default VerifyPasswordHook
