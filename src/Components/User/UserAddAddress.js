import React from 'react'
import { Row,Col } from 'react-bootstrap'
import AddAddressHook from '../../Hook/user/add-address-hook'
import { BusyLabel } from '../Utility/Skeleton'
import useBusy from '../../Hook/utility/use-busy'


export default function UserAddAddress() {
    const [alias, detalis, phone, onChangeAlias, onChangeDetalis, onChangePhone, onSubmit] = AddAddressHook()
    const [submit, busy] = useBusy(onSubmit)
    return (
        <div>
            <Row className="justify-content-start ">
                <div className="admin-content-text pb-2">اضافة عنوان جديد</div>
                <Col sm="8">
                    <input
                        value={alias}
                        onChange={onChangeAlias}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="تسمية العنوان مثلا(المنزل - العمل)"
                    />
                    <textarea
                        value={detalis}
                        onChange={onChangeDetalis}
                        className="input-form-area p-2 mt-3"
                        rows="4"
                        cols="50"
                        placeholder="العنوان بالتفصيل"
                    />
                    <input
                        value={phone}
                        onChange={onChangePhone}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="رقم الهاتف"
                    />
                </Col>
            </Row>
            <Row>
                <Col sm="8" className="d-flex justify-content-end ">
                    <button onClick={submit} className="btn-save d-inline mt-2" disabled={busy}>{busy ? <BusyLabel label="جارى الحفظ..." /> : 'اضافة عنوان'}</button>
                </Col>
            </Row>
        </div>
    )
}
