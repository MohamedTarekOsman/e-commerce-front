/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createOrderCARD} from '../../Redux/actions/checkoutAction';
import notify from '../useNotifaction';
import GetAllUserCartHook from './../cart/get-all-user-cart-hook';


const OrderPayCardHook = (addressDetalis) => {

    const [loading, setLoading] = useState(true);
    // what the card step is doing, so the page can say it instead of leaving the
    // customer on a screen that looks like the button did nothing
    const [cardState, setCardState] = useState('idle');
    const [paymentUrl, setPaymentUrl] = useState('');
    const dispatch = useDispatch()
    const [, , , , , cartID] = GetAllUserCartHook()

    //when user click
    const handelCreateOrderCARD = async () => {
        if (cartID === '0') {
            notify("من فضلك اضف منتجات الى العربه اولا", "warn")
            return
        }
        if (addressDetalis.length <= 0) {
            notify("من فضلك اختر عنوان اولا", "warn")
            return
        }
        setCardState('loading')
        setPaymentUrl('')
        setLoading(true)
        await dispatch(createOrderCARD(cartID, {
            shippingAddress: {
                details: addressDetalis.details,
                phone: addressDetalis.phone,
                city: "",
                postalCode: ""
            }
        }))
        setLoading(false)
    }



    //get response for create order card
    const resOrderCard = useSelector(state => state.checkoutReducer.createOrderCard)
    useEffect(() => {
        if (loading === false) {
            if (resOrderCard && resOrderCard.status === "success" && resOrderCard.session && resOrderCard.session.url) {
                const url = resOrderCard.session.url
                setPaymentUrl(url)
                const win = window.open(url)
                if (win) {
                    setCardState('redirected')
                    notify("تم فتح صفحة الدفع فى نافذة جديدة", "success")
                } else {
                    setCardState('popup-blocked')
                    notify("المتصفح منع فتح صفحة الدفع، اضغط على الرابط بالاسفل", "warn")
                }
            } else {
                setCardState('failed')
                notify("فشل فى اكمال الطلب من فضلك حاول مره اخرى", "warn")
            }
        }
    }, [loading])


    return [handelCreateOrderCARD, cardState, paymentUrl]
}

export default OrderPayCardHook
