import React from 'react'
import { Container, Row } from 'react-bootstrap'
import SubTitle from '../Utility/SubTitle'
import CategoryCard from '../Category/CategoryCard'
import HomeCategoryHook from '../../Hook/category/home-category-hook'




const HomeCategory=()=>{
  const [category,loading,colors]=HomeCategoryHook()
  return (
    <Container>
        <SubTitle title={"التصنيفات"} btntitle={"المزيد"} pathText={"/allcategory"}/>
        <Row className="my-2 d-flex justify-content-between">
          {
            loading===false?(
              category.data?(
                category.data.slice(0,5).map((item,index)=>(<CategoryCard key={index} id={item._id} title={item.name} img={item.image} background={colors[index]}/>))
              ):<h4>لا توجد تصنيفات</h4>
            ):(
              [0, 1, 2, 3, 4].map((index) => (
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
export default HomeCategory
