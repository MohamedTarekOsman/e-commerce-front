/* eslint-disable no-unused-vars */
import React from 'react'
import CartItem from '../Cart/CartItem'
import { Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import UserAllOrderItem from '../User/UserAllOrderItem'
import GetOrderDetalisHook from '../../Hook/admin/get-order-detalis-hook'
import ChangeOrderStatusHook from '../../Hook/admin/change-order-status-hook'
import { BusyLabel } from '../Utility/Skeleton'

export default function AdminOrderDetails() {
    const { id } = useParams()
    const [orderData, cartItems] = GetOrderDetalisHook(id)

    const [formatDate, onChangePaid, changePayOrder, onChangeDeliver, changeDeliverOrder, savingPay, savingDeliver] = ChangeOrderStatusHook(id)

    return (
        <div>

            <UserAllOrderItem orderItem={orderData} />

            <Row className="justify-content-center mt-4 user-data">
                <Col xs="12" className=" d-flex">
                    <div className="admin-content-text py-2">تفاصيل العميل</div>
                </Col>
                <Col xs="12" className="d-flex">
                    <div
                        style={{
                            color: "var(--text-2)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}>
                        الاسم:
                    </div>

                    <div
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}
                        className="mx-2">
                        {orderData ? orderData.user ? orderData.user.name : '' : ''}
                    </div>
                </Col>

                <Col xs="12" className="d-flex">
                    <div
                        style={{
                            color: "var(--text-2)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}>
                        رقم الهاتف:
                    </div>

                    <div
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}
                        className="mx-2">
                        {orderData ? orderData.user ? orderData.user.phone : '' : ''}
                    </div>
                </Col>
                <Col xs="12" className="d-flex">
                    <div
                        style={{
                            color: "var(--text-2)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}>
                        الايميل:
                    </div>

                    <div
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}
                        className="mx-2">
                        {orderData ? orderData.user ? orderData.user.email : '' : ''}
                    </div>
                </Col>
                <Col xs="12" className="d-flex">
                    <div
                        style={{
                            color: "var(--text-2)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}>
                        العنوان:
                    </div>

                    <div
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "Almarai",
                            fontSize: "16px",
                        }}
                        className="mx-2">
                        {orderData && orderData.shippingAddress ? orderData.shippingAddress.details : ''}
                    </div>
                </Col>
                <div className="d-flex mt-2 justify-content-center">
                    <div>
                        <select
                            name="pay"
                            id="paid"
                            onChange={onChangePaid}
                            className="select input-form-area mt-1  text-center w-50">
                            <option value="0">الدفع</option>
                            <option value="true">تم</option>
                            <option value="false">لم يتم</option>
                        </select>
                        <button onClick={changePayOrder} className="btn-a px-2 d-inline mx-1" disabled={savingPay}>{savingPay ? <BusyLabel label="جارى الحفظ..." /> : 'حفظ '}</button>
                    </div>
                    <div>
                        <select
                            onChange={onChangeDeliver}
                            name="deliver"
                            id="deliver"
                            className="select input-form-area mt-1  text-center  w-50">
                            <option value="0">التوصيل</option>
                            <option value="true">تم</option>
                            <option value="false">لم يتم</option>
                        </select>
                        <button onClick={changeDeliverOrder} className="btn-a px-2 d-inline mx-1" disabled={savingDeliver}>{savingDeliver ? <BusyLabel label="جارى الحفظ..." /> : 'حفظ '}</button>
                    </div>
                </div>
            </Row>
        </div>
    )
}
