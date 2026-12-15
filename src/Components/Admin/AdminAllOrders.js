/* eslint-disable no-unused-vars */
import React from 'react'
import AdminAllOrdersItem from './AdminAllOrdersItem'
import { Row } from 'react-bootstrap'
import UserGetAllOrderHook from '../../Hook/user/user-get-all-order-hook'
import  Pagination  from '../Utility/Pagination'
import { RowsSkeleton } from '../Utility/Skeleton'

export default function AdminAllOrders() {
  const [userName, results, paginate, orderData, onPress, loading, failed, get] = UserGetAllOrderHook()

  return (
      <div>
          <div className='admin-content-text'>ادارة جميع الطلبات</div>
          <Row className='justify-content-start'>

              {
                  loading && orderData.length === 0 ? (<RowsSkeleton rows={3} height={120} />) :
                  failed && orderData.length === 0 ? (
                      <div className="orders-note orders-note-warn">
                          تعذر تحميل الطلبات.{' '}
                          <span className="orders-retry" onClick={() => get(1)}>حاول تانى</span>
                      </div>
                  ) :
                  orderData.length >= 1 ? (orderData.map((orderItem, index) => {
                      return <AdminAllOrdersItem key={index} orderItem={orderItem} />
                  })) : <h6>لا يوجد طلبات حتى </h6>
              }

              {
                  paginate.numberOfPages >= 2 ? (<Pagination onPress={onPress} pageCount={paginate.numberOfPages ? paginate.numberOfPages : 0} />) : null
              }
          </Row>
      </div>
  )
}
