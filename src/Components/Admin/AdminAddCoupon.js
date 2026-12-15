import React, { useRef } from 'react'
import { Row, Col} from 'react-bootstrap'
import AddCouponHook from '../../Hook/coupon/add-coupon-hook'
import { BusyLabel } from '../Utility/Skeleton'
import useBusy from '../../Hook/utility/use-busy'
;
import AdminCoupnCard from './AdminCoupnCard';

const AdminAddCoupon = () => {
    const dateRef = useRef();
    const [coupnName, couponDate, couponValue, onChangeName, onChangeDate, onChangeValue, onSubmit, coupons] = AddCouponHook()
    const [submit, busy] = useBusy(onSubmit)
    return (
        <div>
            <Row className="justify-content-start ">
                <div className="admin-content-text pb-4">اضف كوبون جديد</div>
                <Col sm="8">
                    <input
                        value={coupnName}
                        onChange={onChangeName}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="اسم الكوبون"

                    />
                    <input
                        ref={dateRef}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="تاريخ الانتهاء"
                        onChange={onChangeDate}
                        value={couponDate}
                        onFocus={() => dateRef.current.type = "date"}
                        onBlur={() => dateRef.current.type = "text"}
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
                    <button onClick={submit} className="btn-save d-inline mt-2" disabled={busy}>{busy ? <BusyLabel label="جارى الحفظ..." /> : 'حفظ الكوبون'}</button>
                </Col>
            </Row>
            <Row>
                <Col sm="8" className="">
                    {
                        coupons ? (coupons.map((item, index) => {
                            return <AdminCoupnCard key={index} coupon={item} />
                        })) : <h6>لا يوجد كوبونات حتى الان</h6>
                    }

                </Col>
            </Row>

        </div>
    )
}

export default AdminAddCoupon
