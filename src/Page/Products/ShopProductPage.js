/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import CategoryHeader from '../../Components/Category/CategoryHeader'
import SearchCountResult from '../../Components/Utility/SearchCountResult'
import { Col, Container, Row } from 'react-bootstrap'
import SideFilter from '../../Components/Utility/SideFilter'
import CardProductContainer from '../../Components/Products/CardProductContainer'
import Pagination from '../../Components/Utility/Pagination'
import ViewSearchProductsHook from '../../Hook/products/view-search-products-hook'
export default function ShopProductPage() {

  const [items,pagination,onPress,getProduct,results,loading]=ViewSearchProductsHook()
  const [showFilters, setShowFilters] = useState(false)
  
  let pageCount
  if(pagination)pageCount=pagination
  else pageCount=0
  
  return (
    <div style={{minHeight:"100vh"}}>
        <CategoryHeader/>
        <Container>
            <SearchCountResult onClick={getProduct} title={loading ? 'جارى البحث...' : `هناك ${results}  نتيجة بحث`}/>
            {/* On phones the filter sits above the grid and stays folded until it is asked for. */}
            <button
                type="button"
                className="filter-toggle d-md-none"
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
            >
                {showFilters ? 'إخفاء الفلاتر' : 'الفلاتر'}
            </button>
            <Row className='d-flex flex-row'>
                <Col xs="12" md="3" lg="2" className={'d-flex filter-col' + (showFilters ? '' : ' d-none d-md-flex')}><SideFilter/></Col>
                <Col xs="12" md="9" lg="10" className='d-flex '><CardProductContainer products={items} loading={loading} title="" btntitle=""/></Col>
            </Row>
            <Pagination pageCount={pageCount} onPress={onPress}/>
        </Container>
    </div>
  )
}
