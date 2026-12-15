import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminOrderDetails from '../../Components/Admin/AdminOrderDetails'

export default function AdminOrderDetailsPage() {
  return (
    <Container style={{minHeight:"100vh"}}>
        <Row>
            <Col xs="12" md="3" lg="2">
                <AdminSideBar/>
            </Col>
            <Col xs="12" md="9" lg="10">
                <AdminOrderDetails/>
            </Col>
        </Row>
    </Container>
  )
}
