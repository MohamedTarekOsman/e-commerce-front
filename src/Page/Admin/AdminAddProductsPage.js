import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminAddProducts from '../../Components/Admin/AdminAddProducts'

export default function AdminAddProductsPage() {
  return (
    <Container style={{minHeight:"100vh"}}>
    <Row>
        <Col xs="12" md="3" lg="2">
            <AdminSideBar/>
        </Col>
        <Col xs="12" md="9" lg="10">
            <AdminAddProducts/>
        </Col>
    </Row>
    </Container>
  )
}
