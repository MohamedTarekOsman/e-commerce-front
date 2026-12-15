import React from 'react'
import AdminAllProductsCard from './AdminAllProductsCard'
import { Row } from 'react-bootstrap'
import { ProductGridSkeleton } from '../Utility/Skeleton'


export default function AdminAllProductes({products,loading}) {

  return (
    <div>
      <div className='admin-content-text'>ادارة جميع المنتجات</div>
      <Row className='justify-content-between'>
        {
          loading ? (<ProductGridSkeleton count={4} cols="col-12 col-md-6 col-lg-4" />) :
          products && products.data && products.data.length >= 1 ? (
              products.data.map((item,index)=><AdminAllProductsCard key={index} item={item}/>))
          : <h4>لا توجد منتجات حتي الان</h4>
        }
      </Row>
      
    </div>
  )
}
