import React from 'react'
import { Container, Row, Col, Spinner } from 'react-bootstrap'
import { ToastContainer } from 'react-toastify'
import VerifyPasswordHook from '../../Hook/auth/verify-password-hook'

const VerifyPasswordPage = () => {
    const  [code, OnChangeCode, loading, onSubmit] = VerifyPasswordHook()
  return (
    <Container style={{ minHeight: "690px" }}>
    <Row className="py-5 d-flex justify-content-center ">
        <Col sm="12" className="d-flex flex-column ">
            <label className="mx-auto title-login">ادخل الكود المرسل فى الايميل</label>
            <input
                value={code}
                onChange={OnChangeCode}
                placeholder="ادخل الكود..."
                type="text"
                className="user-input my-3 text-center mx-auto"
            />

            <button onClick={onSubmit} className="btn-login mx-auto mt-2" disabled={loading}>
                {loading?<Spinner animation='border' size='sm'/>:'تاكيد'}
            </button>

        </Col>

    </Row>
    <ToastContainer />
</Container>
  )
}

export default VerifyPasswordPage
