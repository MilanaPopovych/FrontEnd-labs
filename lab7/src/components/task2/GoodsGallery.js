import React from "react";
import GoodsCard from "./GoodsCard";

const GOODS_LIST = [
    {
        id: 1,
        title: "Бездротові навушники Sony WH-1000XM5",
        price: 13999,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        title: "Механічна клавіатура Keychron K2",
        price: 4499,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        title: "Смарт-годинник Apple Watch Series 9",
        price: 16499,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        title: "Портативна колонка JBL Charge 5",
        price: 6299,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        title: "Бездротова миша Logitech MX Master 3S",
        price: 4199,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        title: "Електронна книга Kindle Paperwhite",
        price: 7499,
        image: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?auto=format&fit=crop&w=500&q=80"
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