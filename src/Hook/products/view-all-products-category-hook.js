/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { getAllProductsByCategory } from './../../Redux/actions/productsAction';
const ViewAllProductsCategoryHook = (catID, subCategoryID) => {

    let limit = 8;
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    //bumping this refetches the current category and subcategory
    const [reloadKey, setReloadKey] = useState(0);

    const getProduct = async () => {
        setLoading(true)
        await dispatch(getAllProductsByCategory('', limit, catID, subCategoryID))
        setLoading(false)
    }
    //reload when the category in the URL changes, or when a subcategory chip is picked
    useEffect(() => {
        getProduct()
    }, [catID, subCategoryID, reloadKey])

    //when click pagination
    const onPress = async (page) => {
        setLoading(true)
        await dispatch(getAllProductsByCategory(page, limit, catID, subCategoryID))
        setLoading(false)
    }

    const allProducts = useSelector((state) => state.allproducts.allProductCat)

    let items = []; let pagination = [];
    try {
        if (allProducts.data)
            items = allProducts.data;
        else
            items = []
    } catch (e) { }
    try {
        if (allProducts.paginationResult)
            pagination = allProducts.paginationResult.numberOfPages;
        else
            pagination = []
    } catch (e) { }


    const retry = () => setReloadKey((key) => key + 1)

    return [items, pagination, onPress, loading, retry]
}

export default ViewAllProductsCategoryHook
