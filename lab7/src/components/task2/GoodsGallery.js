import React from "react";
import GoodsCard from "./GoodsCard";

const GOODS_LIST = [
    {
        id: 1,
        title: "Бездротові навушники Sony WH-1000XM5",
        price: 13999,
        image: `${process.env.PUBLIC_URL}/images/sony.jpg`
    },
    {
        id: 2,
        title: "Механічна клавіатура Keychron K2",
        price: 4499,
        image: `${process.env.PUBLIC_URL}/images/keychron.jpg`
    },
    {
        id: 3,
        title: "Смарт-годинник Apple Watch Series 9",
        price: 16499,
        image: `${process.env.PUBLIC_URL}/images/watch.jpg`
    },
    {
        id: 4,
        title: "Портативна колонка JBL Charge 5",
        price: 6299,
        image: `${process.env.PUBLIC_URL}/images/jbl.jpg`
    },
    {
        id: 5,
        title: "Бездротова миша Logitech MX Master 3S",
        price: 4199,
        image: `${process.env.PUBLIC_URL}/images/logitech.jpg`
    },
    {
        id: 6,
        title: "Електронна книга Kindle Paperwhite",
        price: 7499,
        image: `${process.env.PUBLIC_URL}/images/kindle.jpg`
    }
];

function GoodsGallery() {
    return (
        <section className="goods-section">
            <h3>Галерея товарів</h3>
            <div className="goods-grid">
                {GOODS_LIST.map((item) => (
                    <GoodsCard
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        price={item.price}
                    />
                ))}
            </div>
        </section>
    );
}

export default GoodsGallery;