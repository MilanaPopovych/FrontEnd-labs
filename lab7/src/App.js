import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsGallery from "./components/task2/GoodsGallery";
import "./App.css";

function App() {
    return (
        <>
            <Header />
            <Content />
            <Image />
            <hr className="task-divider" />
            <GoodsGallery />
        </>
    );
}

export default App;