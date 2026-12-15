import React from 'react'
import { Row, Col } from 'react-bootstrap';
import EditCouponHook from '../../Hook/coupon/edit-coupon-hook'
import { BusyLabel } from '../Utility/Skeleton'
import useBusy from '../../Hook/utility/use-busy'
;
import { useParams } from 'react-router-dom';

const AdminEditCoupon = () => {

    const { id } = useParams();
    const [coupnName, couponDate, couponValue, onChangeName, onChangeDate, onChangeValue, onSubmit] = EditCouponHook(id)
    const [submit, busy] = useBusy(onSubmit)

    return (
        <div>
            <Row className="justify-content-start ">
                <div className="admin-content-text pb-4">تعديل بيانات الكوبون</div>
                <Col sm="8">
                    <input
                        value={coupnName}
                        onChange={onChangeName}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="اسم الكوبون"

                    />
                    <input
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="تاريخ الانتهاء"
                        onChange={onChangeDate}
                        value={couponDate}
                    />
                    <input
                        value={couponValue}
                        onChange={onChangeValue}
                        type="number"
                        className="input-form d-block mt-3 px-3"
                        placeholder="نسبة خصم الكوبون"

                    />
                </Col>
            </Row>
            <Row>
                <Col sm="8" className="d-flex justify-content-end ">
                    <button onClick={submit} className="btn-save d-inline mt-2" disabled={busy}>{busy ? <BusyLabel label="جارى الحفظ..." /> : 'حفظ التعديل'}</button>
                </Col>
            </Row>


        </div>
    )
}

export default AdminEditCoupon
