// The API answers a rejected request with an axios error whose `response` is
// either a validation list ([{message,path,...}]) or {status,message}. These
// helpers turn that into one Arabic sentence the user can act on, so no
// failure ends in silence.

const apiMessage = (res) => {
    const data = res && res.data
    if (!data) return ''
    if (Array.isArray(data)) return (data[0] && data[0].message) || ''
    if (Array.isArray(data.errors)) return (data.errors[0] && data.errors[0].message) || data.message || ''
    return data.message || ''
}

const offline = 'مش قادرين نوصل للسيرفر، اتأكد من النت وجرب تاني'
const generic = 'حصلت مشكلة، جرب تاني'

const byField = (message) => {
    const m = (message || '').toLowerCase()
    if (m.indexOf('password') !== -1) return 'كلمة السر لازم تكون 8 حروف على الأقل'
    if (m.indexOf('phone') !== -1) return 'رقم الهاتف لازم يكون 11 رقم'
    if (m.indexOf('email') !== -1) return 'الايميل مش مكتوب صح'
    if (m.indexOf('name') !== -1) return 'الاسم لازم يكون 3 حروف على الأقل'
    return ''
}

export const loginError = (res) => {
    if (!res || !res.status) return offline
    if (res.status === 401) return 'الايميل او كلمة السر غلط'
    if (res.status === 400) return byField(apiMessage(res)) || 'اكتب الايميل وكلمة السر صح'
    if (res.status === 429) return 'محاولات كتير، استنى شوية وجرب تاني'
    return generic
}

export const registerError = (res) => {
    if (!res || !res.status) return offline
    if (res.status === 409) return 'الايميل ده مسجل بالفعل، جرب تسجل الدخول'
    if (res.status === 400) return byField(apiMessage(res)) || 'راجع البيانات وجرب تاني'
    return generic
}

export const forgotPasswordError = (res) => {
    if (!res || !res.status) return offline
    if (res.status === 404) return 'الايميل ده مش مسجل عندنا'
    if (res.status === 503) return 'الايميل مش بيتبعت دلوقتي، جرب تاني بعد شوية'
    return generic
}

export const codeError = (res) => {
    if (!res || !res.status) return offline
    return 'الكود غلط او انتهت صلاحيته'
}

export const resetPasswordError = (res) => {
    if (!res || !res.status) return offline
    if (res.status === 400) return byField(apiMessage(res)) || 'من فضلك اطلب كود جديد'
    return generic
}

export default apiMessage
