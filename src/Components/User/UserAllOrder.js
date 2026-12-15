/* eslint-disable no-unused-vars */
import React from 'react'
import { Row, Spinner } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import UserAllOrderItem from './UserAllOrderItem'
import UserGetAllOrderHook from '../../Hook/user/user-get-all-order-hook'
import Pagination from '../Utility/Pagination'

export default function UserAllOrder() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [userName, results, paginate, orderData, onPress, loading, failed, get] = UserGetAllOrderHook(sessionId)

  // the card payment sends the shopper back here with session_id
  const paidOrder = orderData.find((order) => order.isPaid === true)
  const payState = sessionId ? (paidOrder ? 'paid' : (loading ? 'checking' : 'pending')) : ''

  return (
    <div>
      {payState === 'checking' && (
        <div className="orders-note">
          <Spinner animation="border" size="sm" className="me-2" />
          بنأكد عملية الدفع...
        </div>
      )}

      {payState === 'paid' && (
        <div className="orders-note orders-note-paid">
          {`تم استلام الدفع بنجاح. طلبك رقم #${paidOrder.id || 0} مدفوع بمبلغ ${paidOrder.totalOrderPrice || 0} جنيه.`}
        </div>
      )}

      {payState === 'pending' && (
        <div className="orders-note orders-note-warn">
          لسه ما وصلناش تأكيد الدفع. لو المبلغ اتخصم، الطلب هيتسجل خلال لحظات وحدّث الصفحة.
        </div>
      )}

      <div className="admin-content-text pb-4">عدد الطلبات  #{results}</div>
      <Row className='justify-content-between'>
        {
          loading && orderData.length === 0 ? (
            <div className="orders-loading">
              <Spinner animation="border" size="sm" className="me-2" />
              جارى تحميل الطلبات...
            </div>
          ) : failed && orderData.length === 0 ? (
            <div className="orders-note orders-note-warn">
              تعذر تحميل الطلبات.{' '}
              <span className="orders-retry" onClick={() => get(1)}>حاول تانى</span>
            </div>
          ) : orderData.length >= 1 ? (orderData.map((orderItem, index) => {
            return <UserAllOrderItem key={index} orderItem={orderItem} />
          })) : <h6>لا يوجد طلبات حتى الان</h6>
        }

        {
          paginate.numberOfPages >= 2 ? (<Pagination onPress={onPress} pageCount={paginate.numberOfPages} />) : null
        }

      </Row>
    </div >
  )
        }
