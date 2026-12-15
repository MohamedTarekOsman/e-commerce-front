import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminAddBrand from '../../Components/Admin/AdminAddBrand'
export default function AdminAddBrandPage() {
  return (
    <Container style={{minHeight:"100vh"}}>
        <Row>
            <Col xs="12" md="3" lg="2">
                <AdminSideBar/>
            </Col>
            <Col xs="12" md="9" lg="10">
                <AdminAddBrand/>
            </Col>
        </Row>
    </Container>
  )
}
