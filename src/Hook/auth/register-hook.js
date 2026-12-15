import { useDispatch,useSelector } from "react-redux"
import notify from "../useNotifaction"
import { createNewUser } from "../../Redux/actions/authAction"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { registerError } from "./authError"

const RegisterHook=()=>{
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [phone,setPhone]=useState('')
    const [password,setPassword]=useState('')
    const [confirmPassword,setConfirmPassword]=useState('')
    const [loading,setLoading]=useState(false)
    const [isPress,setIsPress]=useState(false)


    const onChangeName=(e)=>{
        setName(e.target.value)
    }

    const onChangeEmail=(e)=>{
        setEmail(e.target.value)
    }

    const onChangePhone=(e)=>{
        setPhone(e.target.value)
    }

    const onChangePassword=(e)=>{
        setPassword(e.target.value)
    }

    const onChangeConfirmPasword=(e)=>{
        setConfirmPassword(e.target.value)
    }

    // returns the first problem, or '' when the form is ready to send
    const validationValues=()=>{
        if(name.trim()===""||phone.trim()===""||email.trim()===""||password===""||confirmPassword===""){
            return "من فضلك ادخل كل القيم"
        }
        if(name.trim().length<3){
            return "الاسم لازم يكون 3 حروف على الأقل"
        }
        if(phone.trim().length<11){
            return "رقم الهاتف لازم يكون 11 رقم"
        }
        if(password.length<8){
            return "كلمة السر لازم تكون 8 حروف على الأقل"
        }
        if(confirmPassword!==password){
            return "تأكد من تأكيد كلمة السر بشكل صحيح"
        }
        return ''
    }

    const res =useSelector(state=>state.authReducer.createUser)

    const onSubmit =async () => {
        if(loading) return
        const problem=validationValues()
        if(problem){
            notify(problem,"warning")
            return
        }
        setIsPress(true)
        setLoading(true)
        await dispatch(createNewUser({
            name:name.trim(),
            email:email.trim(),
            password,
            passwordConfirm: confirmPassword,
            phone:phone.trim()
        }))
        setLoading(false)
    }

    useEffect(() => {
        // wait for a real answer to the request that was just sent
        if(!isPress||loading||!res||Array.isArray(res)) return
        if(res.token){
            localStorage.setItem("token", res.token)
            localStorage.setItem("user", JSON.stringify(res.data))
            notify("تم تسجيل الحساب بنجاح","success")
            setTimeout(()=>{
                navigate('/')
            },1000)
        }else{
            notify(registerError(res),"error")
        }
        setIsPress(false)
    },[loading, isPress, res, navigate]);

    return [name ,email ,phone,password ,confirmPassword,loading,isPress,onChangeName,onChangeEmail,onChangePhone,onChangePassword,onChangeConfirmPasword,onSubmit]
}

export default RegisterHook
