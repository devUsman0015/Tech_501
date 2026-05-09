"use client";
import React from "react";
import { Grid, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";
import Image from "next/image";
import AddToCart from "@/components/common/AddToCart";
import AddToWishlist from "@/components/common/AddToWishlist";
import AddToQuickview from "@/components/common/AddToQuickview";
import AddToCompare from "@/components/common/AddToCompare";

const trendingProducts = [
  {
    id: 172,
    imgSrc: "/images/product/product-9.jpg",
    imgHover: "/images/product/product-2.jpg",
    category: "Headphones",
    title:
      "Baseus D02 Pro Bluetooth Earphones – Stereo Wireless 5.0, HIFI Sound",
    price: "5,499",
    oldPrice: "7,999",
    delay: "0s",
    animation: "fadeInUp",
  },
  {
    id: 176,
    imgSrc: "/images/product/product-112.jpg",
    imgHover: "/images/product/product-82.jpg",
    category: "Smartphone",
    title: "Samsung Galaxy S10+, 128GB, Ceramic Black – Unlocked",
    price: "89,999",
    oldPrice: "109,999",
    delay: "0.1s",
    animation: "fadeInUp",
  },
  {
    id: 177,
    imgSrc: "/images/product/product-109.jpg",
    imgHover: "/images/product/product-10.jpg",
    category: "Smartwatch",
    title: "HD 1080P Smart Watch with Video Recorder & Mini Camera",
    price: "12,999",
    oldPrice: "17,999",
    delay: "0.2s",
    animation: "fadeInUp",
  },
  {
    id: 179,
    imgSrc: "/images/product/product-107.jpg",
    imgHover: "/images/product/product-84.jpg",
    category: "Smartwatch",
    title: "Garmin fenix 7 – Adventure Smartwatch, Rugged Outdoor GPS",
    price: "74,999",
    oldPrice: "89,999",
    delay: "0.3s",
    animation: "fadeInUp",
  },
  {
    id: 180,
    imgSrc: "/images/product/product-58.jpg",
    imgHover: "/images/product/product-74.jpg",
    category: "Tablets & iPads",
    title: "2021 Apple iPad 10.2-inch (Wi-Fi, 64GB) – Silver",
    price: "69,999",
    oldPrice: "84,999",
    delay: "0.4s",
    animation: "fadeInUp",
  },
  {
    id: 187,
    imgSrc: "/images/product/product-120.jpg",
    imgHover: "/images/product/product-83.jpg",
    category: "Earphones",
    title: "Apple EarPods with Lightning Connector – White, In-Line Controls",
    price: "3,999",
    oldPrice: "5,499",
    delay: "0s",
    animation: "fadeInUp",
  },
  // repeated to fill carousel
  {
    id: 172,
    imgSrc: "/images/product/product-9.jpg",
    imgHover: "/images/product/product-2.jpg",
    category: "Headphones",
    title:
      "Baseus D02 Pro Bluetooth Earphones – Stereo Wireless 5.0, HIFI Sound",
    price: "5,499",
    oldPrice: "7,999",
    delay: "0.1s",
    animation: "fadeInUp",
  },
  {
    id: 176,
    imgSrc: "/images/product/product-112.jpg",
    imgHover: "/images/product/product-82.jpg",
    category: "Smartphone",
    title: "Samsung Galaxy S10+, 128GB, Ceramic Black – Unlocked",
    price: "89,999",
    oldPrice: "109,999",
    delay: "0.2s",
    animation: "fadeInUp",
  },
  {
    id: 179,
    imgSrc: "/images/product/product-107.jpg",
    imgHover: "/images/product/product-84.jpg",
    category: "Smartwatch",
    title: "Garmin fenix 7 – Adventure Smartwatch, Rugged Outdoor GPS",
    price: "74,999",
    oldPrice: "89,999",
    delay: "0.3s",
    animation: "fadeInUp",
  },
  {
    id: 180,
    imgSrc: "/images/product/product-58.jpg",
    imgHover: "/images/product/product-74.jpg",
    category: "Tablets & iPads",
    title: "2021 Apple iPad 10.2-inch (Wi-Fi, 64GB) – Silver",
    price: "69,999",
    oldPrice: "84,999",
    delay: "0.4s",
    animation: "fadeInUp",
  },
];

export default function TrendingProducts() {
  return (
    <section className="tf-sp-2">
      <div className="container">
        <div className="flat-title wow fadeInUp" data-wow-delay="0s">
          <h5 className="fw-semibold">Trending Products</h5>
          <div className="box-btn-slide relative">
            <div className="swiper-button-prev nav-swiper nav-prev-products snbp40">
              <i className="icon-arrow-left-lg" />
            </div>
            <div className="swiper-button-next nav-swiper nav-next-products snbn40">
              <i className="icon-arrow-right-lg" />
            </div>
          </div>
        </div>
        <Swiper
          className="swiper tf-sw-products"
          breakpoints={{
            0: { slidesPerView: 2 },
            575: { slidesPerView: 3 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            992: { slidesPerView: 5, spaceBetween: 30 },
          }}
          spaceBetween={15}
          grid={{ rows: 2, fill: "row" }}
          modules={[Navigation, Pagination, Grid]}
          pagination={{ clickable: true, el: ".spd40" }}
          navigation={{ prevEl: ".snbp40", nextEl: ".snbn40" }}
        >
          {trendingProducts.map((product, index) => (
            <SwiperSlide
              key={`${product.id}-${index}`}
              className="swiper-slide"
            >
              <div
                className={`card-product style-small style-img-border wow ${product.animation}`}
                data-wow-delay={product.delay}
              >
                <div className="card-product-wrapper">
                  <Link
                    href="#"
                    className="product-img"
                  >
                    <Image
                      className="img-product lazyload"
                      src={product.imgSrc}
                      alt={product.title}
                      width={500}
                      height={500}
                    />
                    <Image
                      className="img-hover lazyload"
                      src={product.imgHover}
                      alt={product.title}
                      width={500}
                      height={500}
                    />
                  </Link>
                  <ul className="list-product-btn">
                    <li>
                      <AddToCart
                        tooltipClass="tooltip-left"
                        productId={product.id}
                      />
                    </li>
                    <li className="d-none d-sm-block wishlist">
                      <AddToWishlist
                        tooltipClass="tooltip-left"
                        productId={product.id}
                      />
                    </li>
                    <li>
                      <AddToQuickview
                        productId={product.id}
                        tooltipClass="tooltip-left"
                      />
                    </li>
                    <li className="d-none d-sm-block">
                      <AddToCompare
                        productId={product.id}
                        tooltipClass="tooltip-left"
                      />
                    </li>
                  </ul>
                </div>
                <div className="card-product-info">
                  <div className="box-title">
                    <div className="d-flex flex-column">
                      <p className="caption text-main-2 font-2">
                        {product.category}
                      </p>
                      <Link
                        href="#"
                        className="name-product body-md-2 fw-semibold text-secondary link"
                      >
                        {product.title}
                      </Link>
                    </div>
                    <p className="price-wrap fw-medium">
                      <span className="new-price price-text fw-medium mb-0">
                        PKR {product.price}
                      </span>
                      <span className="old-price body-md-2 text-main-2 fw-normal">
                        PKR {product.oldPrice}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="d-flex d-lg-none sw-dot-default sw-pagination-products justify-content-center spd40" />
        </Swiper>
      </div>
    </section>
  );
}
