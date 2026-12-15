import React from 'react'
import CategoryHeader from '../../Components/Category/CategoryHeader'
import { Container } from 'react-bootstrap'
import ProductDetails from '../../Components/Products/ProductDetails'
import RateContainer from '../../Components/Rate/RateContainer'
import CardProductContainer from "../../Components/Products/CardProductContainer"
import ViewProductLikeHook from '../../Hook/products/view-product-like-hook'
import { useParams } from 'react-router-dom'
import ViewProductDetailsHook from '../../Hook/products/view-product-details-hook'
import { ProductDetailsSkeleton } from '../../Components/Utility/Skeleton'

export default function ProductDetailsPage() {
  const {id}=useParams()
  // eslint-disable-next-line no-unused-vars
  const [images,items,category,brand,colors,description,price,categoryId,loading,notFound,loadError]=ViewProductDetailsHook(id);
  const [productsLike, likeLoading]=ViewProductLikeHook(categoryId)
  if(items){
    var rateAvg=items.ratingsAverage
    var rateQty=items.ratingsQuantity
  }
  return (
    <div style={{minHeight:"100vh"}}>
        <CategoryHeader/>
        <Container>
          {
            loading ? (<ProductDetailsSkeleton />) :
            notFound ? (<div className="text-center my-5 font">هذا المنتج غير موجود</div>) :
            loadError ? (<div className="text-center my-5 font">تعذر تحميل المنتج. حاول مرة أخرى.</div>) :
            (<React.Fragment key={id}>
              <ProductDetails />
              <RateContainer rateAvg={rateAvg} rateQty={rateQty}/>
              <CardProductContainer productsLike={productsLike.data} loading={likeLoading} title="منتجات قد تعجبك" btntitle=""/>
            </React.Fragment>)
          }
        </Container>
    </div>
  )
}
