/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { useDispatch ,useSelector} from "react-redux";
import { forgetPassword } from "../../Redux/actions/authAction";
import notify from "../useNotifaction";
import { forgotPasswordError } from "./authError";

const ForgetPasswordHook = () => {
        const dispatch=useDispatch();
        const navigate=useNavigate();

        const [email, setEmail]=useState('')
        const [loading, setLoading]=useState(false)

        const onChangeEmail=(e)=>{
            setEmail(e.target.value)
        }
        const onSubmit=async()=>{
            if(loading) return
            if(email.trim()===""){
                notify('من فضلك ادخل الايميل',"warning")
                return
            }
            setLoading(true)
            await dispatch(forgetPassword({email:email.trim()}))
            setLoading(false)
        }

        const res=useSelector(state=>state.authReducer.forgetPassword)
        useEffect(() => {
            if(loading||!res||Array.isArray(res)) return
            if(res.status==="Success"||res.status==="success"){
                localStorage.setItem("user-email",email)
                notify('تم ارسال الكود على الايميل','success')
                setTimeout(()=>{
                    navigate('/user/verify-code')
                },1500)
            }else{
                notify(forgotPasswordError(res),'error')
            }
        }, [loading])
        
        return[onChangeEmail,email,loading,onSubmit]
}

export default ForgetPasswordHook
