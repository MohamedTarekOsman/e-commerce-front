/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { resetPassword } from '../../Redux/actions/authAction';
import notify from '../useNotifaction';
import { useNavigate } from 'react-router-dom';
import { resetPasswordError } from './authError';

const ResetPasswordHook = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [password, setPassword] = useState('')
    const [confirmPassword, setComfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)


    const OnChangePassword = (e) => {
        setPassword(e.target.value)
    }
    const OnChangeConfirmPassword = (e) => {
        setComfirmPassword(e.target.value)
    }
    const onSubmit = async () => {
        if (loading) return
        if (password === "") {
            notify("من فضلك ادخل كلمة السر", "warning")
            return
        }
        if (password.length < 8) {
            notify("كلمة السر لازم تكون 8 حروف على الأقل", "warning")
            return
        }
        if (password !== confirmPassword) {
            notify("كلمة السر غير متطابقه مع تاكيد كلمة السر", "warning");
            return
        }

        setLoading(true)
        await dispatch(resetPassword({
            email: localStorage.getItem("user-email"),
            newPassword: password
        }))
        setLoading(false)
    }

    const res = useSelector(state => state.authReducer.resetPassword)

    useEffect(() => {
        if (loading || !res || Array.isArray(res)) return
        if (res.status === "success") {
            notify("تم تغير كلمة السر بنجاح", "success")
            setTimeout(() => {
                navigate("/login")
            }, 1500);
        } else {
            notify(resetPasswordError(res), "error")
        }
    }, [loading])

    return [password, confirmPassword, loading, OnChangePassword, OnChangeConfirmPassword, onSubmit]

}

export default ResetPasswordHook
