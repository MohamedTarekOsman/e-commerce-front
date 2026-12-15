import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import AdminAddCoupon from '../../Components/Admin/AdminAddCoupon'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
const AdminAddCouponPage = () => {
    return (
        <Container >
            <Row className='py-3'>
                <Col xs="12" md="3" lg="2">
                    <AdminSideBar />
                </Col>

                <Col xs="12" md="9" lg="10">
                    <AdminAddCoupon />
                </Col>
            </Row>
        </Container>
    )
}

export default AdminAddCouponPage
