import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminAllProductes from '../../Components/Admin/AdminAllProductes'
import Pagination from '../../Components/Utility/Pagination'
import ViewProductAdminHook from '../../Hook/admin/view-product-admin-hook'

export default function AdminAllProductsPage  () {

  const [items,onPress,loading]=ViewProductAdminHook()
  let pageCount
  if(items.paginationResult)    pageCount=items.paginationResult.numberOfPages
  else   pageCount=0

  return (
    <Container style={{minHeight:"100vh"}}>
        <Row>
            <Col xs="12" md="3" lg="2">
                <AdminSideBar/>
            </Col>
            <Col xs="12" md="9" lg="10">
                <AdminAllProductes products={items} loading={loading}/>
                <Pagination pageCount={pageCount} onPress={onPress}/>
            </Col>
        </Row>
    </Container>
  )
}
