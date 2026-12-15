import React from 'react'
import { Container, Row } from 'react-bootstrap'
import BrandCard from './BrandCard'

export default function BrandContainer({brand,loading}) {
  return (
    <Container style={{minHeight:"50vh"}}>
        <div className='admin-content-text mt-2'>كل الماركات</div>
        <Row className="my-2 d-flex justify-content-between">
        {
        loading===false?(
          brand.data?(
            brand.data.map((item,index)=><BrandCard id={item._id}  img={item.image} key={index}/>)
          ):<h4>لا توجد براندات</h4>
        ):(
          [0, 1, 2, 3, 4, 5].map((index) => (
            <div key={index} className="col-6 col-md-4 col-lg-2 my-2 d-flex justify-content-center">
              <div className="skeleton skeleton-rect" />
            </div>
          ))
        )
      }
        </Row>
    </Container>
  )
}
