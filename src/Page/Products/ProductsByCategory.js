import React, { useState } from 'react';
import { Container, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Pagination from '../../Components/Utility/Pagination';
import CardProductContainer from './../../Components/Products/CardProductContainer';
import SubCategoryChips from '../../Components/Category/SubCategoryChips';
import { useParams } from 'react-router-dom';
import ViewAllProductsCategoryHook from './../../Hook/products/view-all-products-category-hook';
import useSubCategoriesOfCategory from '../../Hook/subcategory/subcategories-of-category-hook';

const ProductsByCategory = () => {

    const { id } = useParams()
    // '' means every subcategory: the grid shows the whole category
    const [subCategoryId, setSubCategoryId] = useState('')

    const [subCategories, subCategoriesLoading] = useSubCategoriesOfCategory(id)
    const [items, pagination, onPress, loading, retry] = ViewAllProductsCategoryHook(id, subCategoryId)
    if (pagination)
        var pageCount = pagination
    else
        pageCount = 0

    const selectSubCategory = (nextId) => {
        // picking the chip that is already active is a no-op
        if (nextId === subCategoryId) return
        setSubCategoryId(nextId)
    }

    return (
        <div style={{ minHeight: '670px' }}>

            <Container>
                <SubCategoryChips
                    subCategories={subCategories}
                    selected={subCategoryId}
                    onSelect={selectSubCategory}
                    disabled={loading && !subCategoriesLoading}
                />
                <Row className='d-flex flex-row'>

                    <Col sm="12" >
                        {loading ? (
                            <Row className="my-2">
                                {[0, 1, 2, 3].map((index) => (
                                    <div key={index} className="col-6 col-md-4 col-lg-3 d-flex my-2">
                                        <div className="skeleton skeleton-card" />
                                    </div>
                                ))}
                            </Row>
                        ) : (
                            <>
                                <CardProductContainer products={items} title="" btntitle="" />
                                {items.length === 0 ? (
                                    <div className="text-center my-5">
                                        <p>لا توجد منتجات في هذا التصنيف حالياً.</p>
                                        <Link to="/products">تصفح كل المنتجات</Link>
                                        <div className="mt-2">
                                            <button type="button" className="chip" onClick={retry}>إعادة المحاولة</button>
                                        </div>
                                    </div>
                                ) : null}
                            </>
                        )}
                    </Col>
                </Row>

                {loading ? null : <Pagination pageCount={pageCount} onPress={onPress} />}
            </Container>
        </div>
    )
}

export default ProductsByCategory
