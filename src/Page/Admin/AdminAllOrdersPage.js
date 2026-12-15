import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminAllOrders from '../../Components/Admin/AdminAllOrders'

export default function AdminAllOrdersPage() {
  return (
    <Container style={{minHeight:"100vh"}}>
        <Row>
            <Col xs="12" md="3" lg="2">
                <AdminSideBar/>
            </Col>
            <Col xs="12" md="9" lg="10">
                <AdminAllOrders/>
            </Col>
        </Row>
    </Container>
  )
}
