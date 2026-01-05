import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import products from "../data";
import "./Home.css";
import { TurtleIcon } from "lucide-react";

const Home = () => {
  
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div>
      {/* 🔹 Hero Carousel */}
      <section className="mb-10">
        <Slider {...settings}>
          <div>
            <div className="Iphone">
              <h1 className="Big sale iphone">Big Sale on iPhones! 📱</h1>
              <p className="text content">Get up to 20% OFF on Apple devices.</p>
              <Link
                to="/products?brand=Apple"
                className="product class"
              >
                Shop Now
              </Link>
            </div>
          </div>

          <div>
            <div className="Samsung">
              <h1 className="big sale samsung">Samsung Galaxy Sale 🌌</h1>
              <p className="text content">Exclusive discounts on the latest Samsung models.</p>
              <Link
                to="/products?brand=Samsung"
                className="product class"
              >
                Explore Deals
              </Link>
            </div>
          </div>

          <div>
            <div className="OnePlus">
              <h1 className="Bigsale oneplus">OnePlus Launch 🔥</h1>
              <p className="text content">Check out the brand new OnePlus series.</p>
              <Link
                to="/products?brand=OnePlus"
                className="product class"
              >
                View More
              </Link>
            </div>
          </div>

          <div>
            <div className="Xiaomi">
              <h1>Best offer for Xiaomi!📱</h1>
              <p className="text content">Get up to 25% OFF on Xiaomi phones.</p>
              <Link
                to="/products?brand=Xiaomi"
                className="product class"
              >
                View Now
              </Link>
            </div>
          </div>
        </Slider>
      </section>

      {/* 🔹 Categories */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://www.apple.com/v/iphone/home/cd/images/meta/iphone__kqge21l9n26q_og.png" alt="Apple" className="mx-auto mb-2" />
            <p className="font-semibold">Apple</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://images.samsung.com/is/image/samsung/assets/in/explore/brand/5-best-android-mobile-phones-2022-in-india/banner-mobile-720x761-080422.jpg?$720_N_JPG$" alt="Samsung" className="mx-auto mb-2" />
            <p className="font-semibold">Samsung</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://img.etimg.com/thumb/width-420,height-315,imgsize-481039,resizemode-75,msid-77090140/magazines/panache/oneplus-nord-launched-with-90-hz-fluid-display-6-cameras-and-12gb-ram/oneplus-nord-will-be-available-in-two-colour-variants-gray-onyx-and-blue-marble-.jpg" alt="OnePlus" className="mx-auto mb-2" />
            <p className="font-semibold">OnePlus</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://www.zdnet.com/a/img/resize/487ae52f1397377478834eda509722624e7005d4/2022/04/21/d0900a8e-1738-4422-9cb3-0657c529bec0/xiaomi-12-770x433.jpg?auto=webp&fit=crop&height=1200&width=1200" alt="Xiaomi" className="mx-auto mb-2" />
            <p className="font-semibold">Xiaomi</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://media.wired.com/photos/66ba7431496f3c2c777f3c8b/16:9/w_2400,h_1350,c_limit/Google-Pixel-9-Series-SOURCE-Julian-Chokkattu.jpg" alt="Google Pixel" className="mx-auto mb-2" />
            <p className="font-semibold">Google Pixel</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLZ2lHLv0mj1yryyjaU4dKSTX_n4XJPPT32g&s" alt="Vivo" className="mx-auto mb-2" />
            <p className="font-semibold">Vivo</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://i.gadgets360cdn.com/products/large/1532074799_635_Realme_1_db_normal_ndtv.jpg?downsize=*:360" alt="Realme" className="mx-auto mb-2" />
            <p className="font-semibold">Realme</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Oy14KU2hfygBHF1RA38VkAI9UGUS2hzPDA&s" alt="Motorola" className="mx-auto mb-2" />
            <p className="font-semibold">Motorola</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img src="https://www.androidauthority.com/wp-content/uploads/2021/04/nokia-g10-2021-phones.jpg" alt="Nokia" className="mx-auto mb-2" />
            <p className="font-semibold">Nokia</p>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default Home;
