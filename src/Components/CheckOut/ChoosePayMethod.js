/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import ViewAddressesHook from './../../Hook/user/view-addresses-hook';
import OrderPayCashHook from './../../Hook/checkout/order-pay-cash-hook';
import notify from '../../Hook/useNotifaction';
import OrderPayCardHook from '../../Hook/checkout/order-pay-card-hook';
import GetAllUserCartHook from '../../Hook/cart/get-all-user-cart-hook';

const ChoosePayMethoud = () => {

    const [res, addressesLoading] = ViewAddressesHook()
    const [handelChooseAddress, addressDetalis, handelCreateOrderCash] = OrderPayCashHook()
    const [handelCreateOrderCARD, cardState, paymentUrl] = OrderPayCardHook(addressDetalis)
    const [, , totalCartPrice, , totalCartPriceAfterDiscount,] = GetAllUserCartHook()

    const [type, setType] = useState('')
    const changeMathoud = (e) => {
        setType(e.target.value)
    }

    const handelPay = () => {
        if (type === "CARD") {
            handelCreateOrderCARD()
        } else if (type === "CASH") {
            handelCreateOrderCash();
        } else {
            notify("من فضلك اختر طريقة دفع", "warn")
        }
    }

    return (
        <div>
        <div className="admin-content-text pt-5">اختر طريقة الدفع</div>
        <div className="user-address-card my-3 px-3">
            <Row className="d-flex justify-content-between ">
                <Col xs="12" className="my-2">
                    <input
                        onChange={changeMathoud}
                        style={{ cursor: 'pointer' }}
                        name="group"
                        id="group1"
                        type="radio"
                        value="CARD"
                        className="mt-2"
                    />
                    <label style={{ cursor: 'pointer' }} className="mx-2" for="group1">
                        الدفع عن طريق البطاقه الائتمانية
                    </label>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col xs="12" className="d-flex">
                    <input style={{ cursor: 'pointer' }}
                        onChange={changeMathoud}
                        name="group"
                        id="group2"
                        type="radio"
                        value="CASH"
                        className="mt-2"
                    />
                    <label style={{ cursor: 'pointer' }} className="mx-2" for="group2">
                        الدفع عند الاستلام
                    </label>
                </Col>
            </Row>


            <Row className="mt-2">
                <Col xs="4" className="d-flex">
                    <select name="address" id="address" className="select mt-1 px-2 " onChange={handelChooseAddress} >
                        <option value="0">{addressesLoading ? 'جارى تحميل العنوانين...' : 'اختر عنوان للشحن'}</option>
                        {
                            res.data ? (res.data.map((item, index) => {
                                return <option key={item._id} value={item._id}>{item.alies}</option>
                            })) : <option key={0} value={0}>لا يوجد عنوانين مسجلة</option>
                        }

                    </select>
                </Col>
            </Row>



        </div>

        <Row>
            <Col xs="12" className="d-flex justify-content-end">
                <div className="product-price d-inline   border">

                    {
                        totalCartPriceAfterDiscount >= 1 ?
                            `${totalCartPrice} جنيه ... بعد الخصم ${totalCartPriceAfterDiscount} ` :
                            `${totalCartPrice} جنيه`
                    }

                </div>
                <div onClick={handelPay} className="product-cart-add px-3 pt-2 d-inline me-2">{cardState === "loading" ? "جارى التحويل..." : "اتمام الشراء"}</div>
            </Col>
        </Row>

        {cardState === "failed" && (
            <Row className="mt-3">
                <Col xs="12">
                    <div className="checkout-note checkout-note-error">
                        تعذر بدء الدفع بالبطاقة، ولم يتم انشاء الطلب. جرب الدفع عند الاستلام.
                    </div>
                </Col>
            </Row>
        )}

        {cardState === "popup-blocked" && paymentUrl !== "" && (
            <Row className="mt-3">
                <Col xs="12">
                    <div className="checkout-note">
                        المتصفح منع فتح صفحة الدفع.{" "}
                        <a href={paymentUrl} target="_blank" rel="noreferrer">اضغط هنا لاكمال الدفع</a>
                    </div>
                </Col>
            </Row>
        )}

        {cardState === "redirected" && (
            <Row className="mt-3">
                <Col xs="12">
                    <div className="checkout-note">
                        تم فتح صفحة الدفع فى نافذة جديدة. اكمل الدفع هناك ليتحول الطلب لمدفوع.
                    </div>
                </Col>
            </Row>
        )}
    </div>
    )
}

export default ChoosePayMethoud
