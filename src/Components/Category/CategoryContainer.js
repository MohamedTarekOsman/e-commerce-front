import React from 'react'
import { Container, Row } from 'react-bootstrap'
import CategoryCard from './CategoryCard'




export default function CategoryContainer({data,loading}) {

  
  const colors=["blue","orange","yellow","red","green"]


  return (
    <Container style={{minHeight:"50vh"}}>
        <div className='admin-content-text mt-2'>كل التصنيفات</div>
        <Row className="my-2 d-flex justify-content-start">
            {
            loading===false?(
              data?(
                data.map((item,index)=>(<CategoryCard id={item._id} key={index} title={item.name} img={item.image} background={colors[Math.floor(Math.random()*5)]}/>))
              ):<h4 className='m-auto' >لا توجد تصنيفات</h4>
            ):(
              [0, 1, 2, 3, 4, 5].map((index) => (
                <div key={index} className="col-6 col-md-4 col-lg-2 my-4 d-flex justify-content-center">
                  <div className="skeleton skeleton-circle" />
                </div>
              ))
            )
          }
        </Row>
    </Container>
  )
}
