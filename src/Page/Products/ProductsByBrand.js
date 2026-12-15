import React from 'react'
import { Container, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Pagination from '../../Components/Utility/Pagination';
import CardProductContainer from './../../Components/Products/CardProductContainer';
import { useParams } from 'react-router-dom';
import ViewAllProductsBarndHook from './../../Hook/products/view-all-products-barnd-hook';

const ProductsByBrand = () => {

    const { id } = useParams()

    const [items, pagination, onPress, loading] = ViewAllProductsBarndHook(id)
    if (pagination)
        var pageCount = pagination
    else
        pageCount = 0

    return (
        <div style={{ minHeight: '670px' }}>

            <Container>
                <Row className='d-flex flex-row'>

                    <Col sm="12" >
                        <CardProductContainer products={items} loading={loading} title="" btntitle="" />
                        {!loading && items.length === 0 ? (
                            <div className="text-center my-5">
                                <p>لا توجد منتجات لهذه الماركة حالياً.</p>
                                <Link to="/products">تصفح كل المنتجات</Link>
                            </div>
                        ) : null}
                    </Col>
                </Row>

                <Pagination pageCount={pageCount} onPress={onPress} />
            </Container>
        </div>
    )
}

export default ProductsByBrand
