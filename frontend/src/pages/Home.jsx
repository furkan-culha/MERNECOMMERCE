import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../redux/productSlice";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  console.log("Home products state:", products);
  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);
  return (
    <>
      <div>
        <img
          className="w-full h-full object-cover"
          src="https://media.istockphoto.com/id/1076213158/tr/foto%C4%9Fraf/sar%C4%B1-mavi-zemin-%C3%BCzerine-konu%C5%9Fma-balonu-merhaba.jpg?s=612x612&w=is&k=20&c=ugvzOwn9mOgJIlWYzAGbLU2syiCAMI8cOiyQwTsdx3U="
          alt=""
        />
      </div>
      {loading
        ? "loading...."
        : products?.products &&  <div className="flex items-center justify-center gap-5 my-5 flex-wrap">
          {
            products?.products?.map((product,i) => (
              <ProductCard product={product} key={i} />
            ))
          }
        </div>
          }
    </>
  );
};

export default Home;
