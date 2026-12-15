import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { loginUser } from "../../Redux/actions/authAction"
import notify from "../useNotifaction"
import { loginError } from "./authError"



const LoginHook=()=>{
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [loading,setLoading]=useState(false)
    const [isPress,setIsPress]=useState(false)

    const onChangeEmail=(e)=>{
        setEmail(e.target.value)
    }

    const onChangePassword=(e)=>{
        setPassword(e.target.value)
    }


    const res =useSelector(state=>state.authReducer.loginUser)

    const onSubmit=async()=>{
        if(loading) return
        if(email.trim()===''||password===''){
            notify("اكتب الايميل وكلمة السر","warning")
            return
        }
        setIsPress(true)
        setLoading(true)
        await dispatch(loginUser({email:email.trim(),password}))
        setLoading(false)
    }

    useEffect(()=>{
        // wait for a real answer to the request that was just sent
        if(!isPress||loading||!res||Array.isArray(res)) return
        if(res.token){
            localStorage.setItem('token',res.token)
            localStorage.setItem('user',JSON.stringify(res.data))
            notify("تم تسجيل الدخول بنجاح","success")
            // go back to the page that sent the visitor here, if any
            const back = new URLSearchParams(window.location.search).get('redirect')
            const target = back && back.startsWith('/') && !back.startsWith('//') ? back : '/'
            setTimeout(()=>{
                window.location.href=target
            },1000)
        }else{
            notify(loginError(res),"error")
            localStorage.removeItem('token')
            localStorage.removeItem('user')
        }
        setIsPress(false)
    },[loading, isPress, res, navigate])

    return [email,password,loading,isPress,onChangeEmail,onChangePassword,onSubmit]
}

export default LoginHook
