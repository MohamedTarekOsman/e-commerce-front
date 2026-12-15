import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminEditProducts from '../../Components/Admin/AdminEditProducts'

export default function AdminEditProductsPage() {
  return (
    <Container style={{minHeight:"100vh"}}>
    <Row>
        <Col xs="12" md="3" lg="2">
            <AdminSideBar/>
        </Col>
        <Col xs="12" md="9" lg="10">
            <AdminEditProducts/>
        </Col>
    </Row>
    </Container>
  )
}
