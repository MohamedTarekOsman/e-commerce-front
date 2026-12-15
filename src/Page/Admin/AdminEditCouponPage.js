import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import AdminSideBar from '../../Components/Admin/AdminSideBar'
import AdminEditCoupon from '../../Components/Admin/AdminEditCoupon'
const AdminEditCouponPage = () => {
    return (
        <Container >
            <Row className='py-3'>
                <Col xs="12" md="3" lg="2">
                    <AdminSideBar />
                </Col>

                <Col xs="12" md="9" lg="10">
                    <AdminEditCoupon />
                </Col>
            </Row>
        </Container>
    )
}

export default AdminEditCouponPage
