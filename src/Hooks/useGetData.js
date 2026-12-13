import baseUrl from "../Api/baseUrl";

const useGetData =async(url,params)=>{
    const res=await baseUrl.get(url,params)
    return res.data;
}

const useGetDatataToken =async(url)=>{
    // A visitor has no token: send the request without an Authorization header
    // instead of "Bearer null", which the API can only answer with 401.
    const token=localStorage.getItem('token')
    const config=token?{
        headers:{Authorization: `Bearer ${token}`}
    }:undefined
    const res=await baseUrl.get(url,config)
    return res.data;
}

export {useGetData,useGetDatataToken}
